import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './common/prisma.service';
import { AuthModule } from './auth/auth.module';
import { NewsModule } from './news/news.module';
import { RulesModule } from './rules/rules.module';
import { RoadmapModule } from './roadmap/roadmap.module';
import { GalleryModule } from './gallery/gallery.module';
import { PaymentsModule } from './payments/payments.module';
import { DiscordModule } from './discord/discord.module';
import { UploadsModule } from './uploads/uploads.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule, NewsModule, RulesModule, RoadmapModule, GalleryModule, PaymentsModule, DiscordModule, UploadsModule, HealthModule],
  providers: [PrismaService],
})
export class AppModule {}
