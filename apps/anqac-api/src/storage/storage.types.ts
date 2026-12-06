/** Injection token for the bound StorageProvider implementation. */
export const STORAGE_PROVIDER = Symbol('STORAGE_PROVIDER');

/** Logical folders (ARCHITECTURE §3). */
export enum StorageFolder {
  INSTITUTE_LOGOS = 'anqac/institutes/logos',
  STUDENT_PHOTOS = 'anqac/students/photos',
  PAYMENT_SLIPS = 'anqac/payments/slips',
  DOCUMENT_PDFS = 'anqac/documents/pdfs',
}

export interface UploadFileInput {
  buffer: Buffer;
  folder: StorageFolder;
  /** Desired file name without extension; provider generates one if omitted. */
  filename?: string;
  mimeType?: string;
}

export interface StoredFile {
  /** Opaque, provider-specific identifier. Persist it to delete/resolve the file later. */
  key: string;
  /** Public HTTPS URL. */
  url: string;
  bytes: number;
  mimeType?: string;
}

/**
 * Provider contract. Business modules depend on StorageService only, never on a
 * concrete SDK (RULES §3), so swapping Cloudinary → S3/R2/Local is a binding change.
 */
export interface StorageProvider {
  upload(input: UploadFileInput): Promise<StoredFile>;
  delete(key: string): Promise<void>;
  getUrl(key: string): string;
}
