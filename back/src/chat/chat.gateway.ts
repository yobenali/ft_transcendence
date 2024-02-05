import {  UseGuards, Req } from '@nestjs/common';
import { Request } from "express";
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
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

type Game={
  matchId: number
  P1ID: string
  P2ID: string
  P1score: number 
  P2score: number
}
@WebSocketGateway()
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect{
  constructor(
    private readonly chat: ChatService,
    private readonly friend: FriendService,
    ){}
    private connected: Map<string, Socket> = new Map();
    private game: Set<string> = new Set()
    private p1Score = 0
    private p2Score = 0
    private play1Y = 720/2
    private play2Y = 720/2
    private ballX = 1080/2
    private ballY = 720/2
    private moveXball = 1
    private moveYball = 1
    private Players: string[] = []
    private ballSpeed: number = 2;
    private games: Set<Game> = new Set()
  @WebSocketServer() server: Server
  
  async handleConnection(client: Socket, ...args: any[]) {
    console.log('====='+client.id)
    if (client.handshake.headers.cookie){
      let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      this.connected.set(userId, client)

      const channels = await this.chat.getChannels(userId)
      channels.forEach((channel)=>{
        // console.log(channel.id,'===')
        // console.log(this.connected.get(userId).rooms.has(channel.id))
        if(!this.connected.get(userId).rooms.has(channel.id))
          this.connected.get(userId).join(channel.id)
        // console.log(this.connected.get(userId).rooms.has(channel.id))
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

  @SubscribeMessage('game')
  async mmm(@ConnectedSocket() socket: Socket, @MessageBody() msg){

    if (this.game.size >= 2){
      
      this.Players = Array.from(this.game.values())
      console.log('** '+this.Players+'  =  ',socket.id)

      let gameinst: Game = {
        matchId: this.games.size,
        P1ID: this.Players[0],
        P2ID: this.Players[1],
        P1score: 0,
        P2score: 0
      }
      this.server.to(this.Players[0].toString()).emit('Players',
      {
        'id': this.Players[0],
        "Player1Y": this.play1Y,
        "Player2Y": this.play2Y,
        'ballX': this.ballX,
        'ballY': this.ballY
      }
      )      
      this.server.to(this.Players[1].toString()).emit('Players',
      {
        'id': this.Players[1],
        "Player1Y": this.play1Y,
        "Player2Y": this.play2Y,
        'ballX': this.ballX,
        'ballY': this.ballY
      }
      )
      this.games.add(gameinst)
      this.game.delete(this.Players[0])
      this.game.delete(this.Players[1])
    }

  }

  @SubscribeMessage('Update')
  async handleUpdate(@ConnectedSocket() socket:Socket, @MessageBody() msg){
    // console.log(socket.id)
    // if(socket.id === this.Players[0]){
    //   if (msg == 'moveUp')
    //     this.play1Y -= 10
    //   else if (msg == 'moveDown')
    //     this.play1Y += 10
    //     this.ballX = msg.ballX
    //     this.ballY = msg.ballY
    //   }else if (socket.id === this.Players[1]){
    //     this.server.to([this.Players[0], this.Players[1]]).emit('Players', {'Player1Y': this.play1Y,
    //     'Player2Y': this.play2Y,
    //     'ballX': this.ballX,
    //     'ballY': this.ballY
    //     })
    //     if (msg === 'moveUp')
    //     this.play2Y -= 10
    //     else if (msg === 'moveDown')
    //     this.play2Y += 10
    //     // this.ballX = msg.ballX
    //     // this.ballY = msg.ballY
    //   }
  //   this.server.to(this.Players[1]).emit('Players', {'Player1Y': this.play1Y,
  //   'Player2Y': this.play2Y,
  //   'ballX': this.ballX,
  //   'ballY': this.ballY
  // })
    this.ballX += this.moveXball*this.ballSpeed
    this.ballY += this.moveYball*this.ballSpeed
    if (this.ballY >= 720-25){
        this.moveYball = -1
      }else if (this.ballY <= 25)
      this.moveYball = 1
      if (this.ballX-14 >= 1080){
        this.p1Score += 1
        this.server.to([this.Players[0], this.Players[1]]).emit('UpdateScore', {"P1score": this.p1Score,
      'P2score': this.p2Score})
        this.moveXball = -1
      }
      else if (this.ballX+14 < 0){
        this.p2Score += 1
        this.server.to([this.Players[0], this.Players[1]]).emit('UpdateScore', {'P1score': this.p1Score,
          'P2score' : this.p2Score
        })
        this.moveXball = 1
      }
      if (this.ballX - 14<  35 && this.ballY <= this.play1Y+100 && this.ballY >= this.play1Y-100 ){
        this.moveXball = 1
      }else if (this.ballX+14 >= 1080-35 && this.ballY >= this.play2Y-100 && this.ballY < this.play2Y+100){
        this.moveXball = -1
      }
    this.server.to(socket.id).emit("Players", {
      'Player1Y': this.play1Y,
      'Player2Y': this.play2Y,
      "ballX": this.ballX,
      "ballY": this.ballY})
      
  }
  @SubscribeMessage('UpdatePlayersY')
  async updatePlayers(@ConnectedSocket() playerSocket: Socket, @MessageBody() msg){
    if (playerSocket.id === this.Players[0]){
      if (msg === 'moveUp')
        this.play1Y -= 10
      else if (msg === 'moveDown')
        this.play1Y += 10
    }else if (playerSocket.id === this.Players[1]){
      if (msg === 'moveUp')
        this.play2Y -= 10
      else if (msg == 'moveDown')
        this.play2Y += 10
    }
  }

  @SubscribeMessage('message')
  async handleMessage(@ConnectedSocket() socket: Socket, @MessageBody() msg){
    console.log('=>', msg)
    const user = this.chat.getUserFromSocket(socket.handshake.headers.cookie)
    console.log('=>', user)
        //POST MSG
    await this.chat.createMsg(msg.roomName, user, msg.msg)
    this.server.to(msg.roomName).emit('message', { sendID: user ,msg: msg.msg, roomName: msg.roomName})
    //TODO should create a socket room == channelID right after choosin user to have a conv with
      // then send msg to client socket through room(channelID)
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