import { Module } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserService } from 'src/user/user.service';
import { dfaController } from './2fa.controller';
import { dfaService } from './2fa.service';

@Module({
    imports:[],
    controllers:[dfaController],
    providers:[dfaService, PrismaService, UserService]
})

export class dfaModule {}
