import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) {}

    async stats() {
      const [products, users, subscribers, rows] = await Promise.all([
        this.prisma.product.count(),
        this.prisma.user.count(),
        this.prisma.subscriber.count(),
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
}
