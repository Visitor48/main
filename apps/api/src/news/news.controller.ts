import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { CreateNewsDto } from './dto';
import { NewsService } from './news.service';

@Controller('news')
export class NewsController {
  constructor(private news: NewsService) {}
  @Get() list(@Query('search') search?: string, @Query('tag') tag?: string) { return this.news.list(search, tag); }
  @Get(':slug') find(@Param('slug') slug: string) { return this.news.find(slug); }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN, Role.EDITOR) create(@Req() req: any, @Body() dto: CreateNewsDto) { return this.news.create(req.user.sub, dto); }
  @Patch(':id') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN, Role.EDITOR) update(@Param('id') id: string, @Body() dto: CreateNewsDto) { return this.news.update(id, dto); }
  @Delete(':id') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) remove(@Param('id') id: string) { return this.news.delete(id); }
}
