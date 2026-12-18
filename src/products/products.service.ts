import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService, private cloudinary: CloudinaryService) {}

    findAll() {
      return this.prisma.product.findMany({
       include: { images: { orderBy: { position: 'asc' }, take: 1 } },
      });
    }

    async findBySlug(slug: string) {
      const product = await this.prisma.product.findUnique({
         where: { slug },
         include: { images: { orderBy: { position: 'asc' }}, reviews: { orderBy: { createdAt: 'desc' }} },
      });
      if (!product) throw new NotFoundException('Product not found');
      return product;
    }


    create(dto: CreateProductDto) {
      return this.prisma.product.create({ data: dto });
    }

    async addImage(productId: number, file: Express.Multer.File) {
      const res = await this.cloudinary.uploadFile(file);
      const position = await this.prisma.productImage.count({ where: { productId } });
      return this.prisma.productImage.create({
        data: { productId, url: res.secure_url, publicId: res.public_id, position },
      });
    }
}
