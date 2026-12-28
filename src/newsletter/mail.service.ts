import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter;
  private readonly from: string;
  private readonly live: boolean;

  constructor(config: ConfigService) {
    const host = config.get<string>('SMTP_HOST');
    const port = Number(config.get('SMTP_PORT') ?? 587);
    const user = config.get<string>('SMTP_USER');
    this.live = Boolean(host);
    this.from = config.get<string>('MAIL_FROM') || 'Lumen <no-reply@lumen.example>';
    this.transporter = host 
      ? nodemailer.createTransport({
         host, 
         port,
         secure: port === 465,
         auth: user ? { user, pass: config.get<string>('SMTP_PASS') } : undefined,
      })
      : nodemailer.createTransport({ jsonTransport: true });
    if (!host) this.logger.warn('SMTP_HOST is not set: emails are logged, not sent.');
  }

  async send(to: string, subject: string, html: string, unsubscribeUrl?: string) {
    await this.transporter.sendMail({
      from: this.from,
      to,
      subject,
      html,
      headers: unsubscribeUrl ? { 'List-Unsubscribe': `<${unsubscribeUrl}>`} : undefined,
    });
    if (!this.live) this.logger.log(`[dev mail] to=${to} subject="${subject}"`);
  }
}