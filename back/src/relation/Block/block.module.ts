import { Module } from '@nestjs/common';
import { BlockService } from './block.service';
import { BlockController } from './block.controller';
import { PrismaService } from 'prisma/prisma.service';
import { ProfileService } from 'src/profile/profile.service';

@Module({
  providers: [BlockService, PrismaService, ProfileService],
  controllers: [BlockController]
})
export class BlockModule {}
