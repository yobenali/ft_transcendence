import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from 'prisma/prisma.service';
import { FortyTwoStrategy } from './42.strategy';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
    imports: [PassportModule.register({ defaultStrategy: '42' })],
    controllers: [AuthController],
    providers: [FortyTwoStrategy, PrismaService, AuthService],
})  
export class AuthModule {}
