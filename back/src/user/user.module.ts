import { Module} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
        // {
    // provide: APP_GUARD,
    // useClass: AtGuard
  // }
  ],
  controllers: [UserController],
  providers: [PrismaService, UserService],
})
export class UserModule {}
