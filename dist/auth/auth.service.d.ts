import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { SigninDto, SignupDto } from './dto/auth.dto.js';
export declare class AuthService {
    private prisma;
    private jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    signup(dto: SignupDto): Promise<{
        accessToken: string;
        user: {
            id: number;
            createdAt: Date;
            email: string;
            firstName: string | null;
            lastName: string | null;
            role: import("../generated/prisma/enums.js").Role;
            updatedAt: Date;
        };
    }>;
    signin(dto: SigninDto): Promise<{
        acessToken: string;
        user: {
            id: number;
            createdAt: Date;
            email: string;
            firstName: string | null;
            lastName: string | null;
            role: import("../generated/prisma/enums.js").Role;
            updatedAt: Date;
        };
    }>;
    private signToken;
}
