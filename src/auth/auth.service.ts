import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SigninDto, SignupDto } from './dto/auth.dto.js';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwt: JwtService) {}

    async signup(dto: SignupDto) {
      const hash = await argon.hash(dto.password);
      try {
       const user = await this.prisma.user.create({
         data: {
        email: dto.email.toLowerCase(),
        hash,
        firstName: dto.firstName,
        lastName: dto.lastName
       },
       omit: { hash: true },
       });
       return { accessToken: await this.signToken(user.id, user.email), user };
      } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        throw new ConflictException('Email already in use');
      }
       throw e;
      }
    }

  async signin(dto: SigninDto) {
     const found = await this.prisma.user.findUnique({
       where: { email: dto.email.toLowerCase() },
     });
     // Same message for unknown email and wrong password, so emails can't be probed
     if (!found || !(await argon.verify(found.hash, dto.password))) {
        throw new ForbiddenException('Invalid credentials');
     }
     const { hash: _hash, ...user } = found;
     return { accessToken: await this.signToken(user.id, user.email), user };
  }

  private signToken(userId: number, email: string): Promise<string> {
    return this.jwt.signAsync({ sub: userId, email });
  }
}
