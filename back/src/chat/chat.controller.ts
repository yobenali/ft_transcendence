import { Controller, Get, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AtGuard } from 'src/auth/guards/at.guard';

@Controller('chat')
export class ChatController {
    constructor(
        private chat: ChatService
    ){}
    
  @Get("test")
  @UseGuards(AtGuard)
  async f2popo(){
    const tt = await this.chat.joinChannel("99099", "99053")
  }
}
