import { 
 Controller, 
 Get, 
 Post, 
 Patch,
 Delete,
 Param, 
 UseGuards,
 UseInterceptors, 
 ParseIntPipe, 
 UploadedFile, 
 ParseFilePipe, 
 MaxFileSizeValidator, 
 FileTypeValidator, 
 Body
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Role } from "../generated/prisma/client.js";
import { Roles } from '../auth/decorator/roles.decorator.js';
import { JwtGuard } from '../auth/guard/jwt.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductsService } from './products.service.js';


@Controller('products')
export class ProductsController {
    constructor(private products: ProductsService) {}

    @Get()
    findAll() {
      return this.products.findAll();   
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
      return this.products.findBySlug(slug);
    }

    @UseGuards(JwtGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Post()
    create(@Body() dto: CreateProductDto) {
      return this.products.create(dto);
    }

    @UseGuards(JwtGuard, RolesGuard) 
    @Roles(Role.ADMIN)
    @Post(':id/images')
    @UseInterceptors(FileInterceptor('file'))
    upload(
      @Param('id', ParseIntPipe) id: number,
      @UploadedFile(new ParseFilePipe({ validators: [
        new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
        new FileTypeValidator({ fileType: /image\/(jpeg|png|webp)/ }),
      ] })) file: Express.Multer.File,
    ) {
      return this.products.addImage(id, file);
    }

    @UseGuards(JwtGuard, RolesGuard) @Roles(Role.ADMIN) @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
      return this.products.update(id, dto);
    }

    @UseGuards(JwtGuard, RolesGuard) @Roles(Role.ADMIN) @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
      return this.products.remove(id);
    }

    @UseGuards(JwtGuard, RolesGuard) @Roles(Role.ADMIN) @Delete(':id/images/:imageId')
    removeImage(@Param('id', ParseIntPipe) id: number, @Param('imageId', ParseIntPipe) imageId: number)  {
     return this.products.removeImage(id, imageId);
    }
}
