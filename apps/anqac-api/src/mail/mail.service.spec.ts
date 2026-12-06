import type { ConfigService } from '@nestjs/config';

const sendMail = vi.fn().mockResolvedValue({});
const verify = vi.fn();
const createTransport = vi.fn(() => ({ sendMail, verify }));

vi.mock('nodemailer', () => ({ default: { createTransport } }));

const { MailService } = await import('./mail.service.js');

const makeConfig = (overrides: Record<string, unknown> = {}) =>
  ({
    getOrThrow: () => ({
      host: 'smtp.example.com',
      port: 587,
      secure: false,
      user: 'u',
      pass: 'p',
      from: 'ANQAC <no-reply@anqac.org>',
      adminAlertEmail: 'admin@example.com',
      ...overrides,
    }),
  }) as unknown as ConfigService;

describe('MailService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('applies the default from address', async () => {
    const svc = new MailService(makeConfig());
    await svc.sendMail({ to: 'x@example.com', subject: 'Hi', html: '<p>Hi</p>' });
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({ from: 'ANQAC <no-reply@anqac.org>', to: 'x@example.com' }),
    );
  });

  it('does not throw when SMTP verification fails', async () => {
    verify.mockRejectedValueOnce(new Error('ECONNREFUSED'));
    const svc = new MailService(makeConfig());
    await expect(svc.onModuleInit()).resolves.toBeUndefined();
  });

  it('skips verification and refuses to send when SMTP_HOST is unset', async () => {
    const svc = new MailService(makeConfig({ host: undefined }));
    await svc.onModuleInit();
    expect(verify).not.toHaveBeenCalled();
    await expect(svc.sendMail({ to: 'x@example.com', subject: 's', html: 'h' })).rejects.toThrow(
      /SMTP_HOST/,
    );
  });

  it('exposes the admin alert email', () => {
    expect(new MailService(makeConfig()).adminAlertEmail).toBe('admin@example.com');
  });
});
