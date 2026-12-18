import { ConfigService } from "@nestjs/config";
import { Strategy } from 'passport-jwt';
import { PrismaService } from "../../prisma/prisma.service.js";
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private prisma;
    constructor(config: ConfigService, prisma: PrismaService);
    validate(payload: {
        sub: number;
        email: string;
    }): Promise<{
        id: number;
        createdAt: Date;
        email: string;
        firstName: string | null;
        lastName: string | null;
        role: import("../../generated/prisma/enums.js").Role;
        updatedAt: Date;
    }>;
}
export {};
