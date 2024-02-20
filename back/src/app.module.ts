import { Module} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from '../prisma/prisma.service';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AtGuard } from './auth/guards/at.guard';
import { dfaModule } from './2fa/2fa.module';
import { ProfileModule } from './profile/profile.module';
import { FriendModule } from './relation/friend/friend.module';
import { BlockModule } from './relation/Block/block.module';
import { ChatModule } from './chat/chat.module';
import { GameGateway } from './game/game.gateway';
import { GameModule } from './game/game.module';
import { NotifsModule } from './notifs/notifs.module';
import { config } from 'process';
import { ConfigModule } from '@nestjs/config'
@Module({
  imports: [ConfigModule.forRoot({
    envFilePath: '../../.env',
    isGlobal: true
  }),AuthModule,
            UserModule,
            dfaModule,
            ProfileModule,
            FriendModule,
            BlockModule,
            ChatModule,
            GameModule,
            NotifsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
