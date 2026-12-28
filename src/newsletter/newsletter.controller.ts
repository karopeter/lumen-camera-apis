import { Body, Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { Role } from '../generated/prisma/client.js';
import { Roles } from '../auth/decorator/roles.decorator.js';
import { JwtGuard } from '../auth/guard/jwt.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { BroadcastDto, SubscribeDto, UnsubscribeDto } from './dto/newsletter.dto.js';
import { NewsletterService } from './newsletter.service.js';



@Controller('newsletter')
export class NewsletterController {
  constructor(private newsletter: NewsletterService) {}

  @Post() @HttpCode(200)
  subscribe(@Body() dto: SubscribeDto) {
    return this.newsletter.subscribe(dto.email);
  }

  @Post('unsubscribe') @HttpCode(200)
  unsubscribe(@Body() dto: UnsubscribeDto) {
    return this.newsletter.unsubscribe(dto.token);
  }

  @UseGuards(JwtGuard, RolesGuard) @Roles(Role.ADMIN) @Get('subscribers') 
  list() {
    return this.newsletter.list();
  }

  @UseGuards(JwtGuard, RolesGuard) @Roles(Role.ADMIN) @Post('broadcast') @HttpCode(200)
  broadcast(@Body() dto: BroadcastDto) {
    return this.newsletter.broadcast(dto);
  }
}
