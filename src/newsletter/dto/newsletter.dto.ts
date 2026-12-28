import { IsEmail, IsInt, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class SubscribeDto {
   @IsEmail() email: string;
}


export class UnsubscribeDto {
  @IsUUID() token: string;
}


export class BroadcastDto {
  @IsString() @MinLength(3) @MaxLength(120) subject: string;
  @IsString() @MinLength(3) @MaxLength(5000) message: string;
  @IsOptional() @IsInt() productId?: number;
}