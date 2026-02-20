import { Controller, Get, Param, Post } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
@Controller('roadmap')
export class RoadmapController {
  constructor(private prisma: PrismaService) {}
  @Get() list() { return this.prisma.roadmap.findMany({ include: { items: true } }); }
  @Post('vote/:itemId') async vote(@Param('itemId') itemId: string) { return this.prisma.roadmapItem.update({ where: { id: itemId }, data: { votes: { increment: 1 } } }); }
}
