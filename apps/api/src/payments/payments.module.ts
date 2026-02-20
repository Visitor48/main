import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { PrismaService } from '../common/prisma.service';
import { DiscordModule } from '../discord/discord.module';
@Module({ imports:[ConfigModule, DiscordModule], controllers:[PaymentsController], providers:[PaymentsService, PrismaService] }) export class PaymentsModule {}
