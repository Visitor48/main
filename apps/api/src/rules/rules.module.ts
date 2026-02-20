import { Module } from '@nestjs/common';
import { RulesController } from './rules.controller';
import { PrismaService } from '../common/prisma.service';
@Module({ controllers:[RulesController], providers:[PrismaService] }) export class RulesModule {}
