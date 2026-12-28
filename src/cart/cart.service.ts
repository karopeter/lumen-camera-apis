import { BadRequestException,  Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AddCartItemDto, UpdateCartItemDto } from './dto/cart.dto.js';

const MAX_PER_ITEM = 10;

const cartInclude = {
    items: {
      orderBy: { id: 'asc' },
      include: { product: { include: { images: { orderBy: { position: 'asc' },  take: 1 }}}},
    },
}  satisfies  Prisma.CartInclude;

type CartWithItems = Prisma.CartGetPayload<{ include: typeof cartInclude }>;

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async get(cartId?: string) {
    const cart = cartId 
      ? await this.prisma.cart.findUnique({ where: { id: cartId }, include: cartInclude })
      : null;
    return this.format(cart);
  }

  async add(cartId: string | undefined, dto: AddCartItemDto) {
     const product = await this.prisma.product.findUnique({ where: { id: dto.productId } });
     if (!product) throw new NotFoundException('Product not found');

     const cart = 
        (cartId ? await this.prisma.cart.findUnique({ where: { id: cartId} }) : null) ??
        (await this.prisma.cart.create({ data: {} }));

    const key = { cartId_productId: { cartId: cart.id, productId: product.id } };
    const existing = await this.prisma.cartItem.findUnique({ where: key });
    const quantity = (existing?.quantity ?? 0) + dto.quantity;
    this.assertQuantity(quantity, product.stock);

    await this.prisma.cartItem.upsert({
         where: key,
         update: { quantity },
         create: { cartId: cart.id, productId: product.id, quantity },
    });
    return this.get(cart.id);
  }

  async update(cartId: string, itemId: number, dto: UpdateCartItemDto) {
    const item = await this.prisma.cartItem.findFirst({
        where: { id: itemId, cartId },
        include: { product: true },
    });
    if (!item) throw new NotFoundException('Item not found');
    this.assertQuantity(dto.quantity, item.product.stock);

    await this.prisma.cartItem.update({ where: { id: itemId }, data: { quantity: dto.quantity } });
    return this.get(cartId);
  }

  async remove(cartId: string, itemId: number) {
     await this.prisma.cartItem.deleteMany({ where: { id: itemId, cartId } });
     return this.get(cartId);
  }

  private assertQuantity(quantity: number, stock: number) {
    if (stock === 0) throw new BadRequestException('This product is out of stock');
    if (quantity > stock) throw new BadRequestException(`Only ${stock} left in stock`);
    if (quantity > MAX_PER_ITEM) throw new BadRequestException(`You can buy up to ${MAX_PER_ITEM} per order`);
  }

  private format(cart: CartWithItems | null) {
    const items = (cart?.items ?? []).map((i) => ({
        id: i.id,
        quantity: i.quantity,
        product: {
          id: i.product.id,
          slug: i.product.slug,
          name: i.product.name,
          priceCents: i.product.priceCents,
          stock: i.product.stock,
          image: i.product.images[0]?.url ?? null,
        },
    }));
    return {
     id: cart?.id ?? null,
     items,
     count: items.reduce((n, i) => n + i.quantity, 0),
     subtotalCents: items.reduce((n, i) => n + i.quantity * i.product.priceCents, 0),
    };
  }
}
