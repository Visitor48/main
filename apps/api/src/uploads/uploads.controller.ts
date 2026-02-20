import { BadRequestException, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('uploads')
export class UploadsController {
  @Post() @UseInterceptors(FileInterceptor('file')) upload(@UploadedFile() file: Express.Multer.File) {
    const allowed = ['image/jpeg', 'image/png', 'video/mp4'];
    if (!file || !allowed.includes(file.mimetype)) throw new BadRequestException('Invalid type');
    return { key: `uploads/${Date.now()}-${file.originalname}` };
  }
}
