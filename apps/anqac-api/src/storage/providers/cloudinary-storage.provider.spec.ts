import { StorageFolder } from '../storage.types.js';

const uploadStream = vi.fn();
const destroy = vi.fn();
const config = vi.fn();
const url = vi.fn((id: string) => `https://res.cloudinary.com/demo/${id}`);

vi.mock('cloudinary', () => ({
  v2: { config, url, uploader: { upload_stream: uploadStream, destroy } },
}));

const { CloudinaryStorageProvider } = await import('./cloudinary-storage.provider.js');

const creds = { cloudName: 'demo', apiKey: 'k', apiSecret: 's' };

describe('CloudinaryStorageProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    uploadStream.mockImplementation((opts: Record<string, unknown>, cb: Function) => ({
      end: () =>
        cb(undefined, {
          public_id: `${String(opts.folder)}/${String(opts.public_id ?? 'generated')}`,
          secure_url: 'https://res.cloudinary.com/demo/file',
          bytes: 123,
        }),
    }));
  });

  it('uploads images with resource_type image into the given folder', async () => {
    const p = new CloudinaryStorageProvider(creds);
    const res = await p.upload({
      buffer: Buffer.from('x'),
      folder: StorageFolder.STUDENT_PHOTOS,
      filename: 'stu_1',
      mimeType: 'image/png',
    });
    expect(uploadStream.mock.calls[0][0]).toMatchObject({
      folder: 'anqac/students/photos',
      resource_type: 'image',
      public_id: 'stu_1',
    });
    expect(res).toEqual({
      key: 'image:anqac/students/photos/stu_1',
      url: 'https://res.cloudinary.com/demo/file',
      bytes: 123,
      mimeType: 'image/png',
    });
  });

  it('uploads PDFs as raw and deletes using the encoded resource type', async () => {
    const p = new CloudinaryStorageProvider(creds);
    const res = await p.upload({
      buffer: Buffer.from('%PDF'),
      folder: StorageFolder.DOCUMENT_PDFS,
      mimeType: 'application/pdf',
    });
    expect(uploadStream.mock.calls[0][0]).toMatchObject({ resource_type: 'raw' });
    await p.delete(res.key);
    expect(destroy).toHaveBeenCalledWith('anqac/documents/pdfs/generated', {
      resource_type: 'raw',
      invalidate: true,
    });
  });

  it('rejects when Cloudinary returns an error', async () => {
    uploadStream.mockImplementation((_o: unknown, cb: Function) => ({
      end: () => cb({ message: 'boom' }),
    }));
    const p = new CloudinaryStorageProvider(creds);
    await expect(
      p.upload({ buffer: Buffer.from('x'), folder: StorageFolder.PAYMENT_SLIPS }),
    ).rejects.toThrow('boom');
  });

  it('rejects malformed keys', () => {
    const p = new CloudinaryStorageProvider(creds);
    expect(() => p.getUrl('nope')).toThrow();
    expect(() => p.getUrl('video:x')).toThrow();
  });
});
