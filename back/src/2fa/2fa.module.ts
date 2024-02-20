import { Module } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserService } from 'src/user/user.service';
import { dfaController } from './2fa.controller';
import { dfaService } from './2fa.service';
import { ConfigService } from '@nestjs/config';

@Module({
    imports:[],
    controllers:[dfaController],
    providers:[ConfigService,dfaService, PrismaService, UserService]
})

export class dfaModule {}
