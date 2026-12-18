var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let AuthService = class AuthService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    async signup(dto) {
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
        }
        catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
                throw new ConflictException('Email already in use');
            }
            throw e;
        }
    }
    async signin(dto) {
        const found = await this.prisma.user.findUnique({
            where: { email: dto.email.toLowerCase() },
        });
        if (!found || !(await argon.verify(found.hash, dto.password))) {
            throw new ForbiddenException('Invalid credentials');
        }
        const { hash: _hash, ...user } = found;
        return { acessToken: await this.signToken(user.id, user.email), user };
    }
    signToken(userId, email) {
        return this.jwt.signAsync({ sub: userId, email });
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map