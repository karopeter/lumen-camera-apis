import { Module } from '@nestjs/common';
import { NewsletterService } from './newsletter.service.js';
import { NewsletterController } from './newsletter.controller.js';
import { MailService } from './mail.service.js';

@Module({
  providers: [NewsletterService, MailService],
  controllers: [NewsletterController]
})
export class NewsletterModule {}
