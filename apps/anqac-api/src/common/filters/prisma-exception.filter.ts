import { Catch, HttpStatus, Logger, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

/** Shape shared by PrismaClientKnownRequestError from BOTH generated clients. */
interface PrismaKnownError {
  code: string;
  clientVersion: string;
  meta?: { target?: string[] | string; modelName?: string; cause?: string };
  message: string;
}

export function isPrismaKnownError(err: unknown): err is PrismaKnownError {
  return (
    typeof err === 'object' &&
    err !== null &&
    typeof (err as PrismaKnownError).code === 'string' &&
    /^P\d{4}$/.test((err as PrismaKnownError).code) &&
    typeof (err as PrismaKnownError).clientVersion === 'string'
  );
}

/** Maps a Prisma error code to an HTTP status + client-safe message (null = not mapped). */
export function mapPrismaError(err: PrismaKnownError): { status: number; message: string } | null {
  switch (err.code) {
    case 'P2025':
      return { status: HttpStatus.NOT_FOUND, message: 'Record not found' };
    case 'P2002': {
      const target = err.meta?.target;
      const fields = Array.isArray(target) ? target.join(', ') : target;
      return {
        status: HttpStatus.CONFLICT,
        message: fields ? `A record with this ${fields} already exists` : 'Duplicate record',
      };
    }
    case 'P2003':
      return {
        status: HttpStatus.CONFLICT,
        message: 'Operation violates a relation to another record',
      };
    default:
      return null;
  }
}

/**
 * Registered as APP_FILTER. Translates known Prisma errors (matched by code, so it
 * works for the global and tenant clients alike); everything else goes to Nest's
 * default handler unchanged.
 */
@Catch()
export class PrismaExceptionFilter extends BaseExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  override catch(exception: unknown, host: ArgumentsHost): void {
    const mapped = isPrismaKnownError(exception) ? mapPrismaError(exception) : null;
    if (!mapped) {
      super.catch(exception, host);
      return;
    }
    this.logger.debug(`Prisma ${(exception as PrismaKnownError).code} → ${mapped.status}`);
    const res = host.switchToHttp().getResponse<{
      status: (code: number) => { json: (body: unknown) => void };
    }>();
    res.status(mapped.status).json({
      statusCode: mapped.status,
      message: mapped.message,
      error: HttpStatus[mapped.status],
    });
  }
}
