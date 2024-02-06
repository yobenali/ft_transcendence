import { Module } from '@nestjs/common';
import { FriendService } from './friend.service';
import { FriendController } from './friend.controller';
import { UserService } from '../../user/user.service';
import { PrismaService } from 'prisma/prisma.service';
import { ProfileService } from 'src/profile/profile.service';
import { ChatService } from 'src/chat/chat.service';

@Module({
  providers: [FriendService,
              UserService,
              PrismaService,
              ChatService,
            ProfileService],
  controllers: [FriendController]
})
export class FriendModule {}
