import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsController } from './products.controller.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';


@Module({
  imports: [CloudinaryModule],
  providers: [ProductsService],
  controllers: [ProductsController]
})
export class ProductsModule {}
