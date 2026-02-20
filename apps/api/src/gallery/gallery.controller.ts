import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
@Controller('gallery')
export class GalleryController {
  constructor(private prisma: PrismaService) {}
  @Get('albums') listAlbums() { return this.prisma.galleryAlbum.findMany({ include: { assets: true } }); }
}
