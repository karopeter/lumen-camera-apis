import { IsInt, IsOptional, IsString, Matches, Min } from 'class-validator';

export class UpdateProductDto {
 @IsOptional() @IsString() name?: string;
 @IsOptional() @Matches(/^[a-z0-9-]+$/) slug?: string;
 @IsOptional() @IsString() description?: string;
 @IsOptional() @IsInt() @Min(0) priceCents?: number;
 @IsOptional() @IsInt() @Min(0) comparePriceCents?: number | null;
 @IsOptional() @IsInt() @Min(0) stock?: number;
}