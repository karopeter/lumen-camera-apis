var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
let ProductsService = class ProductsService {
    prisma;
    cloudinary;
    constructor(prisma, cloudinary) {
        this.prisma = prisma;
        this.cloudinary = cloudinary;
    }
    findAll() {
        return this.prisma.product.findMany({
            include: { images: { orderBy: { position: 'asc' }, take: 1 } },
        });
    }
    async findBySlug(slug) {
        const product = await this.prisma.product.findUnique({
            where: { slug },
            include: { images: { orderBy: { position: 'asc' } }, reviews: { orderBy: { createdAt: 'desc' } } },
        });
        if (!product)
            throw new NotFoundException('Product not found');
        return product;
    }
    create(dto) {
        return this.prisma.product.create({ data: dto });
    }
    async addImage(productId, file) {
        const res = await this.cloudinary.upload(file);
        const position = await this.prisma.productImage.count({ where: { productId } });
        return this.prisma.productImage.create({
            data: { productId, url: res.secure_url, publicId: res.public_id, position },
        });
    }
};
ProductsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, CloudinaryService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map