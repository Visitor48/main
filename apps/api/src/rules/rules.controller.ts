import { Body, Controller, Get, Post } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
@Controller('rules')
export class RulesController {
  constructor(private prisma: PrismaService) {}
  @Get() list() { return this.prisma.ruleSection.findMany({ include: { blocks: true } }); }
  @Post() create(@Body() body: any) { return this.prisma.ruleSection.create({ data: body }); }
}
