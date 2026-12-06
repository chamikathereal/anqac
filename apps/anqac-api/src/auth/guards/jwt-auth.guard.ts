import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import { AUTH_ADMIN_SELECT, type AuthenticatedAdmin, type JwtPayload } from '../auth.types.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';

interface RequestLike {
  headers: Record<string, string | string[] | undefined>;
  user?: AuthenticatedAdmin;
}

/**
 * Registered globally (APP_GUARD): every route requires a valid Bearer JWT
 * unless marked @Public(). The admin is re-loaded on each request so that
 * deactivated users lose access immediately, not when their token expires.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwt: JwtService,
    private readonly prisma: GlobalPrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const req = context.switchToHttp().getRequest<RequestLike>();
    const token = JwtAuthGuard.extractBearer(req.headers.authorization);
    if (!token) throw new UnauthorizedException('Missing bearer token');

    let payload: JwtPayload;
    try {
      payload = await this.jwt.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    const admin = await this.prisma.adminUser.findUnique({
      where: { id: payload.sub },
      select: AUTH_ADMIN_SELECT,
    });
    if (!admin || !admin.isActive) {
      throw new UnauthorizedException('Account is inactive or no longer exists');
    }

    const { isActive: _isActive, ...user } = admin;
    req.user = user;
    return true;
  }

  static extractBearer(header: string | string[] | undefined): string | undefined {
    if (typeof header !== 'string') return undefined;
    const [scheme, token] = header.split(' ');
    return scheme?.toLowerCase() === 'bearer' && token ? token : undefined;
  }
}
