import { Controller, Get, UseGuards, DefaultValuePipe, ParseIntPipe, Query} from '@nestjs/common';
import { Role } from "../generated/prisma/client.js";
import { Roles } from '../auth/decorator/roles.decorator.js';
import { JwtGuard } from '../auth/guard/jwt.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { AdminService } from './admin.service.js';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminController {
   constructor(private admin: AdminService) {}

   @Get('stats')
   stats() {
    return this.admin.stats();
   }

  @Get('analytics')
  analaytics(@Query('days', new DefaultValuePipe(30), ParseIntPipe) days: number) {
    return this.admin.analytics(days)
  }
}
