import {  UseGuards, Req } from '@nestjs/common';
import { Request } from "express";
import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { ChatService } from './chat.service';
type msgLoad = {
  id: number,
  msg: string
}

@WebSocketGateway()
export class ChatGateway {
  constructor(
    private readonly chat: ChatService
  ){}
  @WebSocketServer() server: Server
  @SubscribeMessage('message')
  handleMessage(@ConnectedSocket() socket: Socket, @MessageBody() msg): void{
    console.log(' msg=>', socket.id)
    const user = this.chat.getUserFromSocket(socket.handshake.headers.cookie)
    // console.log('=>', socket.handshake.headers.cookie)
    this.server.to('room').emit('message', { id: user ,msg: msg})
  }

  @SubscribeMessage('join_group')
  joinGroup(@ConnectedSocket() socket:Socket){
    this.server.in(socket.id).socketsJoin("room")
  }
}



/* 
TO CREATE ROOM
socket.join(room)


*/