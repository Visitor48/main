import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { CreateNewsDto } from './dto';
import { NewsStatus } from '@prisma/client';
@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}
  list(search?: string, tag?: string) {
    return this.prisma.news.findMany({ where: { AND: [search ? { OR: [{ title: { contains: search, mode: 'insensitive' } }, { content: { contains: search, mode: 'insensitive' } }] } : {}, tag ? { tags: { has: tag } } : {}, { status: NewsStatus.PUBLISHED }] }, orderBy: { publishedAt: 'desc' } });
  }
  find(slug: string) { return this.prisma.news.findUnique({ where: { slug } }); }
  create(authorId: string, dto: CreateNewsDto) { return this.prisma.news.create({ data: { ...dto, authorId, publishedAt: dto.status === NewsStatus.PUBLISHED ? new Date() : null } }); }
  update(id: string, dto: CreateNewsDto) { return this.prisma.news.update({ where: { id }, data: dto }); }
  delete(id: string) { return this.prisma.news.delete({ where: { id } }); }
}
