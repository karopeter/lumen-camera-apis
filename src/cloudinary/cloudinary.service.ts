import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';


@Injectable()
export class CloudinaryService {
  constructor(config: ConfigService) {
    cloudinary.config({
        cloud_name: config.get('CLOUDINARY_CLOUD_NAME'),
        api_key: config.get('CLOUDINARY_API_KEY'),
        api_secret: config.get('CLOUDINARY_API_SECRET'),
    });
  }

  uploadFile(file: Express.Multer.File, folder = 'lumen'): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => 
      cloudinary.uploader
        .upload_stream({ folder }, (err, res) => (err || !res ? reject(err) : resolve(res)))
        .end(file.buffer),
    );
  }

  deleteFile(publicId: string) {
    return cloudinary.uploader.destroy(publicId);
  }
}
