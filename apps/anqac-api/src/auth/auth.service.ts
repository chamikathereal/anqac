import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { AuthConfig } from '../config/configuration.js';
import { GlobalPrismaService } from '../prisma/global-prisma.service.js';
import {
  AUTH_ADMIN_SELECT,
  type AuthenticatedAdmin,
  type JwtPayload,
  type LoginResponse,
} from './auth.types.js';
import type { LoginDto } from './dto/login.dto.js';
import { hashPassword, verifyPassword } from './password.util.js';

const INVALID_CREDENTIALS = 'Invalid email or password';

@Injectable()
export class AuthService {
  private readonly expiresIn: string;

  constructor(
    private readonly prisma: GlobalPrismaService,
    private readonly jwt: JwtService,
    config: ConfigService,
  ) {
    this.expiresIn = config.getOrThrow<AuthConfig>('auth').jwtExpiresIn;
  }

  async login({ email, password }: LoginDto): Promise<LoginResponse> {
    const user = await this.prisma.adminUser.findUnique({
      where: { email: email.trim().toLowerCase() },
      select: { ...AUTH_ADMIN_SELECT, passwordHash: true },
    });

    // Same message for unknown email, wrong password and inactive account,
    // so the endpoint can't be used to enumerate accounts.
    // Always run a bcrypt compare (against a dummy hash for unknown emails) so
    // response timing doesn't reveal whether the account exists.
    const passwordOk = await verifyPassword(
      password,
      user?.passwordHash ?? (await this.dummyHash()),
    );
    if (!user || !passwordOk || !user.isActive) {
      throw new UnauthorizedException(INVALID_CREDENTIALS);
    }

    const admin: AuthenticatedAdmin = {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    };
    const payload: JwtPayload = { sub: admin.id, email: admin.email, role: admin.role };
    const accessToken = await this.jwt.signAsync(payload);
    return { accessToken, expiresIn: this.expiresIn, admin };
  }

  private dummyHashPromise?: Promise<string>;
  private dummyHash(): Promise<string> {
    this.dummyHashPromise ??= hashPassword('timing-equaliser-not-a-real-password');
    return this.dummyHashPromise;
  }

  async me(id: string): Promise<AuthenticatedAdmin> {
    const user = await this.prisma.adminUser.findUnique({
      where: { id },
      select: AUTH_ADMIN_SELECT,
    });
    if (!user) throw new NotFoundException('Admin not found');
    const { isActive: _isActive, ...admin } = user;
    return admin;
  }
}
