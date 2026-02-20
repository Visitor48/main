import { Injectable, Logger } from '@nestjs/common';
@Injectable()
export class DiscordService {
  private readonly logger = new Logger(DiscordService.name);
  async linkDiscord(userId: string, discordId: string) { this.logger.log(`linkDiscord user=${userId} discord=${discordId}`); return { userId, discordId }; }
  async grantRole(discordId: string, roleId: string) { this.logger.log(`grantRole ${discordId} => ${roleId}`); return true; }
  async revokeRole(discordId: string, roleId: string) { this.logger.log(`revokeRole ${discordId} => ${roleId}`); return true; }
}
