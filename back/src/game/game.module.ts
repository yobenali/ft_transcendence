import { Module } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { ChatController } from 'src/chat/chat.controller';
import { ChatModule } from 'src/chat/chat.module';
import { ChatService } from 'src/chat/chat.service';
import { GameGateway } from './game.gateway';
import { GameController } from './game.controller';
import { GameService } from './game.service';

@Module({
  providers: [GameGateway, PrismaService, GameService, ChatService],
  controllers: [GameController],
})
export class GameModule {}
