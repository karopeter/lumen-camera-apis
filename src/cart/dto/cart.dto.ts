import { IsInt, Max, Min } from 'class-validator';

export class AddCartItemDto {
 @IsInt() @Min(1) productId: number;
 @IsInt() @Min(1) @Max(10) quantity: number;
}

export class UpdateCartItemDto {
 @IsInt() @Min(1) @Max(10) quantity: number;
}