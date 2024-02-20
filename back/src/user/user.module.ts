import { Module} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { JwtModule } from '@nestjs/jwt';
import { AtGuard } from 'src/auth/guards/at.guard';
import { ProfileService } from 'src/profile/profile.service';
import { ConfigService } from '@nestjs/config';
@Module({
  imports: [
  //       {
  //   provide: APP_GUARD,
  //   useClass: AtGuard
  // }
  ],
  controllers: [UserController],
  providers: [ConfigService,PrismaService, UserService, ProfileService],
})
export class UserModule {}
