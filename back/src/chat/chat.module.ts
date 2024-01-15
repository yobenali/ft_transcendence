import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatGateway } from './chat.gateway';
import { PrismaService } from 'prisma/prisma.service';
import { FriendService } from 'src/relation/friend/friend.service';
import { ProfileService } from 'src/profile/profile.service';

@Module({
  providers: [ChatService, ChatGateway, PrismaService, FriendService, ProfileService],
  controllers: [ChatController]
})
export class ChatModule {}
