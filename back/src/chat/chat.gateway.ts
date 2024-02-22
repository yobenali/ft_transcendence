import {  UseGuards, Req } from '@nestjs/common';
import { Request } from "express";
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { ChatService } from './chat.service';
import { FriendService } from 'src/relation/friend/friend.service';
import { join } from 'path';
import { channel } from 'diagnostics_channel';
type msgLoad = {
  id: number,
  msg: string
}


@WebSocketGateway()
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect{
  constructor(
    private readonly chat: ChatService,
    private readonly friend: FriendService,
    ){}
    private connected: Map<string, Socket> = new Map();
 
  @WebSocketServer() server: Server
  
  async handleConnection(client: Socket, ...args: any[]) {
    console.log('chat socket ====='+client.id)
    if (client.handshake.headers.cookie){
      let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      this.connected.set(userId, client)

      const channels = await this.chat.getChannels(userId)
      console.log(userId,"has those channels ",channels)

      channels.forEach((channel)=>{
        // console.log(this.connected.get(userId).rooms.has(channel.id))
        if(!this.connected.get(userId).rooms.has(channel.id)){

          console.log("??????",this.connected.get(userId).rooms.has(channel.id))
          this.connected.get(userId).join(channel.id)
        }
      })
    }

  }

  // async handleConnection(client: Socket, ...args: any[]) {
    
  //   this.game.add(client.id)
  //   this.game.forEach((value, value2)=>console.log(value+" = "))
  //   client.emit('game', 'in game')

  // }
  async handleDisconnect(client: any) {
//       let newGame: String[]
//       this.game.forEach((value)=>{
//         if (value === client.id)
//           this.game.delete(value)
//       })
//       // this.Players.forEach((value)=>{
//       //   if (value === client.id){
//       //     this.play1Y = 720/2
//       //     this.play2Y = 720/2
//       //     this.ballX = 1080/2
//       //     this.ballY = 720/2
//       //     this.moveXball = 1
//       //     this.moveYball = 1
//       //   }

//       // })

}

  async resetGameData(){}




  @SubscribeMessage('message')
  async handleMessage(@ConnectedSocket() socket: Socket, @MessageBody() msg){
    const user = this.chat.getUserFromSocket(socket.handshake.headers.cookie)
    console.log('the user is =>', user)
    console.log('msg object =>', msg)
        //POST MSG
        console.log('=>obj', { sendID: user ,msg: msg.msg, roomName: msg.roomName})
    await this.chat.createMsg(msg.roomName, user, msg.msg)
    this.server.to(msg.roomName).emit('message', { sendID: user ,msg: msg.msg, roomName: msg.roomName})
    // console.log('=>room', msg.roomName)
    //TODO should create a socket room == channelID right after choosin user to have a conv with
      // then send msg to ckjsdgfgsdfglient socket through room(channelID)
  }
  

  //ON CLICK => emit to server/client join room
        //   => create channel with both users in db
  // @SubscribeMessage('join_channel')
  // async joinChannel(@ConnectedSocket() socket: Socket, @MessageBody() msg){
  //   const userID = this.chat.getUserFromSocket(socket.handshake.headers.cookie)
  //   console.log(socket.id, ' ', userID)
  //   socket.rooms.forEach((v,v2, s)=>{
  //     console.log(s)
  //   })

    
  //   const channel = await this.chat.getChannelID(userID, msg.receiveID)
  //   if (!socket.rooms.has(channel.id))
  //     socket.join(channel.id)
  // }
  //should find a way to add both users socket to room


  // @SubscribeMessage('join_group')

  // joinGroup(@ConnectedSocket() socket:Socket){
  //   this.server.in(socket.id).socketsJoin("room")
  // }
}



/* 
TO CREATE ROOM
socket.join(room)


*/