import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from "../../prisma/prisma.service.js";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(config: ConfigService, private prisma: PrismaService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
        });
    }


    // Whatever this returns becomes request.user 
    async validate(payload: { sub: number; email: string }) {
       const user = await this.prisma.user.findUnique({
         where: { id: payload.sub },
         omit: { hash: true },
       });
       if (!user) throw new UnauthorizedException();
       return user;
    }
}