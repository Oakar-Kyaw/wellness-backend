import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';
import sharp from 'sharp';

@Injectable()
export class ImageCompressionPipe implements PipeTransform {
  async transform(
    file: Express.Multer.File | undefined,
    metadata: ArgumentMetadata,
  ) {
    // If no file, just return undefined (skip compression)
    console.log('meta', metadata);
    if (!file) {
      return undefined;
    }

    // Compress image if file exists
    const compressedImageBuffer = await sharp(file.buffer)
      .resize(800) // optional resize
      .webp({ quality: 80 }) // compress to WebP
      .toBuffer();

    return {
      ...file,
      buffer: compressedImageBuffer,
      size: compressedImageBuffer.length,
    };
  }
}
