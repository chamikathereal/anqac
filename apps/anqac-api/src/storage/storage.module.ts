import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { StorageConfig } from '../config/configuration.js';
import { StorageProviderName } from '../config/env.validation.js';
import { CloudinaryStorageProvider } from './providers/cloudinary-storage.provider.js';
import { StorageService } from './storage.service.js';
import { STORAGE_PROVIDER, type StorageProvider } from './storage.types.js';

@Global()
@Module({
  providers: [
    {
      provide: STORAGE_PROVIDER,
      inject: [ConfigService],
      useFactory: (config: ConfigService): StorageProvider => {
        const storage = config.getOrThrow<StorageConfig>('storage');
        switch (storage.provider) {
          case StorageProviderName.Cloudinary:
            return new CloudinaryStorageProvider(storage.cloudinary);
          default:
            throw new Error(`Unsupported STORAGE_PROVIDER: ${String(storage.provider)}`);
        }
      },
    },
    StorageService,
  ],
  exports: [StorageService],
})
export class StorageModule {}
