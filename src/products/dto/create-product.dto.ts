import { IsInt, IsOptional, IsString, Matches, Min } from 'class-validator';

export class CreateProductDto {
  @IsString() name: string;
  @Matches(/^[a-z0-9-]+$/) slug: string;
  @IsString() description: string;
  @IsInt() @Min(0) priceCents: number;
  @IsOptional() @IsInt() @Min(0) comparePriceCents?: number;
  @IsInt() @Min(0) stock: number;
}


