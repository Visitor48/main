import { Module } from '@nestjs/common';
import { RoadmapController } from './roadmap.controller';
import { PrismaService } from '../common/prisma.service';
@Module({ controllers:[RoadmapController], providers:[PrismaService] }) export class RoadmapModule {}
