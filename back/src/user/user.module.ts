import { Module} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { JwtModule } from '@nestjs/jwt';
import { AtGuard } from 'src/auth/guards/at.guard';
@Module({
  imports: [
  //       {
  //   provide: APP_GUARD,
  //   useClass: AtGuard
  // }
  ],
  controllers: [UserController],
  providers: [PrismaService, UserService],
})
export class UserModule {}
