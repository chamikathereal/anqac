import { Global, Module } from '@nestjs/common';
import { GlobalPrismaService } from './global-prisma.service.js';
import { TenantPrismaService } from './tenant-prisma.service.js';

@Global()
@Module({
  providers: [GlobalPrismaService, TenantPrismaService],
  exports: [GlobalPrismaService, TenantPrismaService],
})
export class PrismaModule {}
