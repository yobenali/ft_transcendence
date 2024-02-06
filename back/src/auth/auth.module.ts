import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from 'prisma/prisma.service';
import { FortyTwoStrategy } from './42.strategy';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { tokenStrat } from './strategy/token.strategy';

@Module({
    imports: [
        PassportModule,
        JwtModule.register({
        secret: 'lmodpass',
        global: true
    })],
    controllers: [AuthController],
    providers: [FortyTwoStrategy,tokenStrat, PrismaService, AuthService],
})  
export class AuthModule {}
