import { BadRequestException, createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const CartId = createParamDecorator((required: boolean | undefined, ctx: ExecutionContext ) => {
   const header = ctx.switchToHttp().getRequest<Request>().headers['x-cart-id'];
   const id = Array.isArray(header) ? header[0] : header;
   if (!id && required) throw new BadRequestException('x-cart-id header is required');
   return id;
});