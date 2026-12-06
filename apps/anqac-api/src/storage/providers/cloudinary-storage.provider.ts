import { Logger } from '@nestjs/common';
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary';
import type { StorageConfig } from '../../config/configuration.js';
import type { StorageProvider, StoredFile, UploadFileInput } from '../storage.types.js';

type ResourceType = 'image' | 'raw';

/**
 * The ONLY place in the codebase allowed to import `cloudinary`.
 * Key format: `${resource_type}:${public_id}` so deletes target the right resource type.
 */
export class CloudinaryStorageProvider implements StorageProvider {
  private readonly logger = new Logger(CloudinaryStorageProvider.name);

  constructor(config: StorageConfig['cloudinary']) {
    if (!config.cloudName || !config.apiKey || !config.apiSecret) {
      this.logger.warn('Cloudinary credentials are not fully configured — uploads will fail');
    }
    cloudinary.config({
      cloud_name: config.cloudName,
      api_key: config.apiKey,
      api_secret: config.apiSecret,
      secure: true,
    });
  }

  static resourceTypeFor(mimeType?: string): ResourceType {
    // PDFs and non-image files are stored as "raw" so they are delivered byte-for-byte.
    return mimeType?.startsWith('image/') ? 'image' : 'raw';
  }

  static encodeKey(resourceType: ResourceType, publicId: string): string {
    return `${resourceType}:${publicId}`;
  }

  static decodeKey(key: string): { resourceType: ResourceType; publicId: string } {
    const idx = key.indexOf(':');
    const type = key.slice(0, idx);
    if (idx <= 0 || (type !== 'image' && type !== 'raw')) {
      throw new Error(`Invalid Cloudinary storage key: "${key}"`);
    }
    return { resourceType: type, publicId: key.slice(idx + 1) };
  }

  upload(input: UploadFileInput): Promise<StoredFile> {
    const resourceType = CloudinaryStorageProvider.resourceTypeFor(input.mimeType);
    return new Promise<StoredFile>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: input.folder,
          resource_type: resourceType,
          ...(input.filename ? { public_id: input.filename, overwrite: true } : {}),
        },
        (error, result?: UploadApiResponse) => {
          if (error || !result) {
            reject(new Error(`Cloudinary upload failed: ${error?.message ?? 'no result'}`));
            return;
          }
          resolve({
            key: CloudinaryStorageProvider.encodeKey(resourceType, result.public_id),
            url: result.secure_url,
            bytes: result.bytes,
            mimeType: input.mimeType,
          });
        },
      );
      stream.end(input.buffer);
    });
  }

  async delete(key: string): Promise<void> {
    const { resourceType, publicId } = CloudinaryStorageProvider.decodeKey(key);
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType, invalidate: true });
  }

  getUrl(key: string): string {
    const { resourceType, publicId } = CloudinaryStorageProvider.decodeKey(key);
    return cloudinary.url(publicId, { resource_type: resourceType, secure: true });
  }
}
