import { Body,  Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SigninDto, SignupDto } from './dto/auth.dto.js';
import { JwtGuard } from './guard/jwt.guard.js';
import { GetUser } from './decorator/get-user.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('signup')
  signup(@Body() dto: SignupDto) {
    return this.auth.signup(dto);
  }

  @HttpCode(200)
  @Post('signin')
  signin(@Body() dto: SigninDto) {
    return this.auth.signin(dto);
  }

  @UseGuards(JwtGuard)
  @Get('me')
  me(@GetUser() user: unknown) {
    return user;
  }
}
