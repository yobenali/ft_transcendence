import { Module } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { ChatService } from 'src/chat/chat.service';
import { ProfileModule } from 'src/profile/profile.module';
import { ProfileService } from 'src/profile/profile.service';
import { NotifsGateway } from './notifs.gateway';

@Module({
  providers: [NotifsGateway, ProfileService, ChatService,PrismaService],
})
export class NotifsModule {}
