import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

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

    update(id: number, dto: UpdateProductDto) {
      return this.prisma.product.update({ where: { id }, data: dto });
    }

    async remove(id: number) {
      const product = await this.prisma.product.findUnique({ where: { id }, include: { images: true } });
      if (!product) throw new NotFoundException('Product not found');
      await this.prisma.product.delete({ where: { id } });
      await Promise.allSettled(product.images.map((i) => this.cloudinary.deleteFile(i.publicId)));
      return { deleted: true };
    }

    async removeImage(productId: number, imageId: number) {
      const image = await this.prisma.productImage.findFirst({ where: { id: imageId, productId } });
      if (!image) throw new NotFoundException('Image not found');
      await this.prisma.productImage.delete({ where: { id: imageId } });
      await this.cloudinary.deleteFile(image.publicId).catch(() => undefined);
      return { deleted: true };
    }
}
