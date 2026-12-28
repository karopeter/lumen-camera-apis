import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'
import { PrismaService } from '../prisma/prisma.service.js';
import { MailService } from './mail.service.js';
import { BroadcastDto } from './dto/newsletter.dto.js';

type MailProduct = { 
   name: string; 
   slug: string; 
   priceCents: number; 
   images: { url: string }[]
  }

const ESCAPES: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);
const money = (cents: number) => 
   (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

@Injectable()
export class NewsletterService {
  private readonly logger = new Logger(NewsletterService.name);


  constructor(
    private prisma: PrismaService,
    private mail: MailService,
    private config: ConfigService,
  ) {}


  async subscribe(email: string) {
    const address = email.toLowerCase();
    const existing = await this.prisma.subscriber.findUnique({ where: { email: address } });
    if (existing?.active) return { subscribed: true };

    const sub = existing 
      ? await this.prisma.subscriber.update({ where: { id: existing.id }, data: { active: true } })
      : await this.prisma.subscriber.create({ data: { email: address } });

      // Welcome email only for new or returning subscribers, never block the request 
      void this.mail
        .send(
          sub.email,
          'Welcome to Lumen',
          this.render({
            subject: 'Welcome to Lumen',
            message: 'Thanks for subscribi ng. You will be first to hear about new camera, deals and photography  tips.',
            token: sub.token,
          }),
          this.unsubscribeUrl(sub.token),
        )
        .catch((err: Error) => this.logger.warn(`Welcome email failed: ${err.message}`));

        return { subscribed: true };
  }

  async unsubscribe(token: string) {
    const { count } = await this.prisma.subscriber.updateMany({ where: { token }, data: { active: false } });
    return { unsubscribed: count > 0 };
  }
  
  list()  {
    return this.prisma.subscriber.findMany({
      select: { id: true, email: true, active: true, createdAt: true }, // hide token
      orderBy: { createdAt: 'desc' },
    });
  }

  async broadcast(dto: BroadcastDto) {
    const product = dto.productId
       ? await this.prisma.product.findUnique({
        where: { id: dto.productId },
        include: { images: { orderBy: { position: 'asc' }, take: 1 } },
       })
       : null;
    if (dto.productId && !product) throw new NotFoundException('Product not found');
    const subs = await this.prisma.subscriber.findMany({ where: { active: true } });
    let sent = 0;
    let failed = 0;

    for (let i = 0; i < subs.length; i += 10) {
      const results = await Promise.allSettled(
        subs.slice(i, i + 10).map((s) => 
         this.mail.send(
          s.email,
          dto.subject,
          this.render({ subject: dto.subject, message: dto.message, product, token: s.token }),
          this.unsubscribeUrl(s.token),
         ),
        ),
      );
     for (const r of results) {
       if (r.status === 'fulfilled') sent++;
       else {
        failed++;
        this.logger.warn(`Email failed: ${(r.reason as Error)?.message}`);
       }
     } 
    }
     return { recipients: subs.length, sent, failed };
  }

    private unsubscribeUrl(token: string) {
    return `${this.config.getOrThrow<string>('FRONTEND_URL')}/unsubscribe?token=${token}`;
  }

  private render(opts: { subject: string; message: string; token: string; product?: MailProduct | null }) {
    const base = this.config.getOrThrow<string>('FRONTEND_URL');
    const body = esc(opts.message).replace(/\n/g, '<br>');
    const p = opts.product;
    const productBlock = p
      ? `<div style="margin:24px 0;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden">
           ${p.images[0] ? `<img src="${p.images[0].url}" alt="" style="width:100%;display:block">` : ''}
           <div style="padding:20px">
             <p style="margin:0;font-size:18px;font-weight:700">${esc(p.name)}</p>
             <p style="margin:4px 0 16px;color:#ea580c;font-size:18px;font-weight:700">${money(p.priceCents)}</p>
             <a href="${base}/products/${p.slug}" style="display:inline-block;background:#ea580c;color:#fff;text-decoration:none;padding:12px 24px;border-radius:999px;font-weight:600">Shop now</a>
           </div>
         </div>`
      : '';
    return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917">
      <p style="letter-spacing:4px;font-weight:700;color:#ea580c">LUMEN</p>
      <h1 style="font-size:24px;margin:8px 0 16px">${esc(opts.subject)}</h1>
      <p style="line-height:1.6">${body}</p>
      ${productBlock}
      <p style="margin-top:32px;font-size:12px;color:#78716c">You are receiving this because you subscribed to Lumen updates.
        <a href="${this.unsubscribeUrl(opts.token)}" style="color:#78716c">Unsubscribe</a></p>
    </div>`;
  }
}
