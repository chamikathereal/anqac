import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';
import type { MailConfig } from '../config/configuration.js';

export interface SendMailInput {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  /** Overrides MAIL_FROM. */
  from?: string;
}

@Injectable()
export class MailService implements OnModuleInit {
  private readonly logger = new Logger(MailService.name);
  private readonly config: MailConfig;
  private readonly transporter: Transporter;

  constructor(config: ConfigService) {
    this.config = config.getOrThrow<MailConfig>('mail');
    this.transporter = nodemailer.createTransport({
      host: this.config.host,
      port: this.config.port,
      secure: this.config.secure,
      auth: this.config.user ? { user: this.config.user, pass: this.config.pass } : undefined,
    });
  }

  /** Verifies SMTP on boot but never blocks startup (dev may run without SMTP). */
  async onModuleInit(): Promise<void> {
    if (!this.config.host) {
      this.logger.warn('SMTP_HOST is not set — outgoing mail is disabled until configured');
      return;
    }
    try {
      await this.transporter.verify();
      this.logger.log(`SMTP ready (${this.config.host}:${this.config.port})`);
    } catch (err) {
      this.logger.warn(`SMTP verification failed: ${(err as Error).message}`);
    }
  }

  /** Recipient for internal admin notifications (ADMIN_ALERT_EMAIL). */
  get adminAlertEmail(): string | undefined {
    return this.config.adminAlertEmail;
  }

  async sendMail(input: SendMailInput): Promise<void> {
    if (!this.config.host) {
      throw new Error('Cannot send mail: SMTP_HOST is not configured');
    }
    await this.transporter.sendMail({
      from: input.from ?? this.config.from,
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
    });
  }
}
