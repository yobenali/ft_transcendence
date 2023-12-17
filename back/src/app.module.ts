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

@Module({
  imports: [AuthModule,
            UserModule,
            dfaModule],
  controllers: [],
  providers: [

],
})
export class AppModule {}
