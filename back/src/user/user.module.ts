import { Module} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [JwtModule.register({
    secret: 'lmodpas'
  })],
  controllers: [UserController],
  providers: [PrismaService, UserService],
})
export class UserModule {}
