import { ConnectedSocket, OnGatewayConnection, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { resolve } from 'path';
import { Server, Socket } from 'socket.io';
import { ChatService } from 'src/chat/chat.service';

type Game={
  matchId: number
  P1ID: number
  P2ID: number
  P1score: number 
  P2score: number
}

@WebSocketGateway({namespace: 'game'})
export class GameGateway implements OnGatewayConnection{
  constructor(
    private readonly chat: ChatService
  ){}

  private connected: Map<number, Socket> = new Map();
  private queue: Set<number> = new Set();
  private inGame: Set<Game> = new Set();
  
  @WebSocketServer() server: Server

  async handleConnection(client: any, ...args: any[]) {
    console.log(client.id+' =======')
    if (client.handshake.headers.cookie){
      let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      this.connected.set(userID, client)
      if (this.isUserInGame(userID))
        this.server.to(this.connected.get(userID).id).emit('isgame', true)
    }

    this.connected.forEach((value, key)=>{
      console.log('***'+value.id+'***')
    })
  }


  isUserInGame(id : number): boolean{
    let find: boolean = false
    this.inGame.forEach((value)=>{
      console.log(value.P1ID+' '+value.P2ID)
      if (id === value.P1ID || id === value.P2ID)
        find = true
    })  
    return find
  }


  @SubscribeMessage("quitGame")
  async quitGame(@ConnectedSocket() client: Socket){
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    this.inGame.forEach((value)=>{
      if (userId === value.P1ID || userId === value.P2ID){
        this.server.to([this.connected.get(value.P1ID).id,
          this.connected.get(value.P2ID).id]).emit('ingame', false)
          //ADD MATCH DATA AND STUFF...
        this.inGame.delete(value)
      }
    })
  }

  @SubscribeMessage('isgame')
  async isInGame(@ConnectedSocket() client:Socket){
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    let find: boolean = false
    this.inGame.forEach((value)=>{
      if (userId === value.P1ID || value.P2ID)
        find = true
    })
    this.server.to(client.id).emit('isgame', find)
  }
  @SubscribeMessage('JoinQueue')
  async handleJoinQ(client: any, payload: any){
    if (client.handshake.headers.cookie){
      const userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      if (!this.queue.has(userId) && !this.isUserInGame(userId))
        this.queue.add(userId)
      if (this.queue.size >= 2 && !this.isUserInGame(userId)){
        let Players = Array.from(this.queue.keys())
        let game: Game = {
          matchId : this.inGame.size,
          P1ID: Players[0],
          P2ID: Players[1],
          P1score: 0,
          P2score: 0
        }
        this.inGame.add(game)
        await new Promise(resolve =>setTimeout(resolve, 2000))
        this.queue.delete(game.P1ID)
        this.queue.delete(game.P2ID)
        this.server.to([this.connected.get(game.P1ID).id,
              this.connected.get(game.P2ID).id]).emit('isgame', true)
      }
    }
    console.log('players in Q: ')
    this.queue.forEach((value)=>{
      console.log('=> '+value)
    })
    console.log('players in game: ')
    this.inGame.forEach((value)=>{
      console.log('=> '+value.matchId+'  ('+value.P1ID+','+value.P2ID+')')
    })  
  }
}
