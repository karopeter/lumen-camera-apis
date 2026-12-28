import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) {}

    async stats() {
      const [products, users, subscribers, rows] = await Promise.all([
        this.prisma.product.count(),
        this.prisma.user.count(),
        this.prisma.subscriber.count({  where: { active: true }}),
        this.prisma.product.findMany({
          select: { id: true, name: true, slug: true, priceCents: true, stock: true },
          orderBy: { stock: 'asc' },
        }),
      ]);
      return {
        products,
        users,
        subscribers,
        inventoryValueCents: rows.reduce((sum, p) => sum + p.priceCents * p.stock, 0),
        outOfStock: rows.filter((p) => p.stock === 0).length,
        needsRestock: rows
          .filter((p) => p.stock <= 5)
          .slice(0, 8)
          .map(({ id, name, slug, stock }) => ({ id, name, slug, stock })),
      };
    }


    async analytics(days: number) {
      const span = Math.min(Math.max(days || 30, 7), 90);
      const since = new Date();
      since.setUTCHours(0, 0, 0, 0);
      since.setUTCDate(since.getUTCDate() - (span - 1));
      const where = { createdAt: { gte: since } };
      const select = { createdAt: true };

      const [users, subs, products] = await Promise.all([
        this.prisma.user.findMany({ where, select }),
        this.prisma.subscriber.findMany({ where, select }),
        this.prisma.product.findMany({ where, select }),
      ]);

      const day = (d: Date) => d.toISOString().slice(0, 10);
      const map = new Map<string, { date: string; users: number; subscribers: number;  products: number}>();
      for (let i = 0; i < span; i++) {
        const d = new Date(since);
        d.setUTCDate(since.getUTCDate() + i);
        map.set(day(d), { date: day(d), users: 0, subscribers: 0, products: 0 });
      }
      users.forEach((r) => { const p = map.get(day(r.createdAt)); if (p) p.users++; });
      subs.forEach((r) => { const p = map.get(day(r.createdAt)); if (p) p.subscribers++ });
      products.forEach((r) => { const p = map.get(day(r.createdAt)); if (p) p.products++ });

      return { days: span, points: [...map.values()] };
    }
}
