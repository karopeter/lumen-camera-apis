import {Body,  Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CartId } from './decorator/cart-id.decorator.js';
import { AddCartItemDto, UpdateCartItemDto } from './dto/cart.dto.js';
import { CartService } from './cart.service.js';

@Controller('cart')
export class CartController {
    constructor(private cart: CartService) {}


    @Get()
    get(@CartId() id?: string) {
      return this.cart.get(id);
    }

    @Post('items')
    add(@CartId() id: string | undefined, @Body() dto: AddCartItemDto) {
        return this.cart.add(id, dto);
    }

    @Patch('items/:itemId')
    update(
     @CartId(true) id: string,
     @Param('itemId', ParseIntPipe) itemId: number,
     @Body() dto: UpdateCartItemDto,
    ) {
      return this.cart.update(id, itemId, dto);
    }

    @Delete('items/:itemId')
    remove(@CartId(true) id: string, @Param('itemId', ParseIntPipe) itemId: number) {
      return this.cart.remove(id, itemId);
    }
}
