import { AuthService } from './auth.service.js';
import { SigninDto, SignupDto } from './dto/auth.dto.js';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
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
    me(user: unknown): unknown;
}
