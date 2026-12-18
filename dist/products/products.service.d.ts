import { PrismaService } from '../prisma/prisma.service.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
export declare class ProductsService {
    private prisma;
    private cloudinary;
    constructor(prisma: PrismaService, cloudinary: CloudinaryService);
    findAll(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<({
        images: {
            id: number;
            position: number;
            productId: number;
            url: string;
            publicId: string;
        }[];
    } & {
        name: string;
        slug: string;
        description: string;
        priceCents: number;
        comparePriceCents: number | null;
        stock: number;
        id: number;
        rating: number;
        reviewCount: number;
        createdAt: Date;
    })[]>;
    findBySlug(slug: string): Promise<{
        images: {
            id: number;
            position: number;
            productId: number;
            url: string;
            publicId: string;
        }[];
        reviews: {
            name: string;
            id: number;
            rating: number;
            createdAt: Date;
            productId: number;
            comment: string;
        }[];
    } & {
        name: string;
        slug: string;
        description: string;
        priceCents: number;
        comparePriceCents: number | null;
        stock: number;
        id: number;
        rating: number;
        reviewCount: number;
        createdAt: Date;
    }>;
    create(dto: CreateProductDto): import("../generated/prisma/models.js").Prisma__ProductClient<{
        name: string;
        slug: string;
        description: string;
        priceCents: number;
        comparePriceCents: number | null;
        stock: number;
        id: number;
        rating: number;
        reviewCount: number;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace.js").GlobalOmitConfig | undefined;
    }>;
    addImage(productId: number, file: Express.Multer.File): Promise<{
        id: number;
        position: number;
        productId: number;
        url: string;
        publicId: string;
    }>;
}
