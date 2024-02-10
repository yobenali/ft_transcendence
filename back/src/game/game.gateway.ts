import { ConnectedSocket, MessageBody, OnGatewayConnection, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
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
type Customs={
  matchId: number
  P1BallColor?: string
  P1PaddleColor?: string
  P1map?: number
  P2BallColor?: string
  P2PaddleColor?: string
  P2map?: number
}
@WebSocketGateway({namespace: 'game'})
export class GameGateway implements OnGatewayConnection{
  constructor(
    private readonly chat: ChatService
  ){}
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
  private connected: Map<number, Socket> = new Map();
  private queue: Set<number> = new Set();
  private Game: Set<Game> = new Set();
  private inGame: Set<number> = new Set()
  private customs: Map<number,Customs> = new Map()
  @WebSocketServer() server: Server

  async handleConnection(client: any, ...args: any[]) {
    console.log(client.id+' =======')
    if (client.handshake.headers.cookie){
      let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      this.connected.set(userID, client)
      if (this.isUserGame(userID))
        this.server.to(this.connected.get(userID).id).emit('isgame', true)
    }

    this.connected.forEach((value, key)=>{
      console.log('***'+value.id+'***')
    })
  }

  getMatch(userID:number):Game{
    let t: Game
    this.Game.forEach((value)=>{
      
      console.log("m "+{value}.value)
      if( value.P1ID === userID || value.P2ID === userID){
          t = value
        }
    })
    return t
  }


  isUserGame(id : number): boolean{
    let find: boolean = false
    this.Game.forEach((value)=>{
      console.log(value.P1ID+' '+value.P2ID)
      if (id === value.P1ID || id === value.P2ID)
        find = true
    })  
    return find
  }

    @SubscribeMessage('game')
  async mmm(@ConnectedSocket() socket: Socket, @MessageBody() msg){
    let cookie = socket.handshake.headers.cookie
    if (cookie){
      let userID = this.chat.getUserFromSocket(cookie)
      if (this.isUserGame(userID) === true){
        let match = this.getMatch(userID)
        this.server.to([this.connected.get(match.P1ID).id,
          this.connected.get(match.P2ID).id]).emit("Players",{
            "Player1Y": this.play1Y,
            "Player2Y": this.play2Y,
            'ballX': this.ballX,
            'ballY': this.ballY
          })
      }
    }
    // if (this.game.size >= 2){
      
    //   this.Players = Array.from(this.game.values())
    //   console.log('** '+this.Players+'  =  ',socket.id)

    //   let gameinst: Game = {
    //     matchId: this.games.size,
    //     P1ID: this.Players[0],
    //     P2ID: this.Players[1],
    //     P1score: 0,
    //     P2score: 0
    //   }
    //   this.server.to(this.Players[0].toString()).emit('Players',
    //   {
    //     'id': this.Players[0],
    //     "Player1Y": this.play1Y,
    //     "Player2Y": this.play2Y,
    //     'ballX': this.ballX,
    //     'ballY': this.ballY
    //   }
    //   )      
    //   this.server.to(this.Players[1].toString()).emit('Players',
    //   {
    //     'id': this.Players[1],
    //     "Player1Y": this.play1Y,
    //     "Player2Y": this.play2Y,
    //     'ballX': this.ballX,
    //     'ballY': this.ballY
    //   }
    //   )
    //   this.games.add(gameinst)
    //   this.game.delete(this.Players[0])
    //   this.game.delete(this.Players[1])
    // }

  }

  @SubscribeMessage("getCustoms")
  async getCustomizations(@ConnectedSocket() client: Socket){
    let cookie = client.handshake.headers.cookie
    if (cookie){
      let userId = this.chat.getUserFromSocket(cookie)
      let match:Game = this.getMatch(userId)
      if (match === undefined)
        return 
      let customs = this.customs.get(match.matchId)
      if (customs !== undefined && customs.P1BallColor !== undefined 
        && customs.P2BallColor !== undefined){
          console.log('ur customs: '+customs.P1BallColor+' '+customs.P2BallColor)
          let P1 = this.connected.get(match.P1ID).id
          let P2 = this.connected.get(match.P2ID)
          this.server.to(this.connected.get(match.P1ID).id)
          .emit('getCustoms',
                 {'ballColor': customs.P1BallColor,
                  "P1paddleColor": customs.P1PaddleColor,
                  "P2PaddleColor": customs.P2PaddleColor,
                  "map": customs.P1map})
          this.server.to(this.connected.get(match.P2ID).id)
          .emit('getCustoms', {
              'ballColor': customs.P2BallColor,
              "P1paddleColor": customs.P1PaddleColor,
              "P2paddleColor": customs.P2PaddleColor,
              "map": customs.P2map
          })
        }
    }
  }

  @SubscribeMessage("readyForGame")
  async setCustomsData(
    @ConnectedSocket() client:Socket,
    @MessageBody() body){
      if (client.handshake.headers.cookie){
        let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
        let match: Game= this.getMatch(userID)
        console.log("="+this.getMatch(userID))
        if (match.P1ID === userID){
          if(this.customs.get(match.matchId) !== undefined){
            let tmp = this.customs.get(match.matchId)
            tmp.P1BallColor = body.ballColor
            tmp.P1PaddleColor = body.paddleColor
            tmp.P1map = body.map
            this.customs.delete(match.matchId)
            this.customs.set(match.matchId, tmp)
          }else{
            let data : Customs={
              matchId: match.matchId,
              P1BallColor: body.ballColor,
              P1PaddleColor: body.paddleColor,
              P1map: body.map 
            }
            this.customs.set(match.matchId, data)
          }
          
        }else if (match.P2ID === userID){
          if (this.customs.get(match.matchId) !== undefined){
            let tmp = this.customs.get(match.matchId)
            tmp.P2BallColor = body.ballColor
            tmp.P1PaddleColor = body.paddleColor
            tmp.P1map = body.map
            this.customs.delete(match.matchId)
            this.customs.set(match.matchId, tmp)
          }else{

            let data:Customs={
              matchId: match.matchId,
              P2BallColor: body.ballColor,
              P2PaddleColor: body.paddleColor,
              P2map: body.map
            }
            this.customs.set(match.matchId, data)
          }
        }
        let customs = this.customs.get(match.matchId)
        if (customs !== undefined && customs.P1BallColor !== undefined 
          && customs.P2BallColor !== undefined){
            console.log('ur customs: '+customs.P1BallColor+' '+customs.P2BallColor)
            let P1 = this.connected.get(match.P1ID).id
            let P2 = this.connected.get(match.P2ID)
            this.server.to([this.connected.get(match.P1ID).id,
              this.connected.get(match.P2ID).id
            ]).emit('getCustoms', customs)
          }
          
        }
  }


  @SubscribeMessage("quitGame")
  async quitGame(@ConnectedSocket() client: Socket){
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    this.Game.forEach((value)=>{
      if (userId === value.P1ID || userId === value.P2ID){
        this.server.to([this.connected.get(value.P1ID).id,
          this.connected.get(value.P2ID).id]).emit('game', false)
          //ADD MATCH DATA AND STUFF...
          this.customs.delete(value.matchId)
        this.Game.delete(value)
      }
    })
  }

  @SubscribeMessage('isgame')
  async isGame(@ConnectedSocket() client:Socket){
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    let find: boolean = false
    this.Game.forEach((value)=>{
      if (userId === value.P1ID || value.P2ID)
        find = true
    })
    this.server.to(client.id).emit('isgame', find)
  }
  @SubscribeMessage('JoinQueue')
  async handleJoinQ(client: any, payload: any){
    if (client.handshake.headers.cookie){
      const userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      if (!this.queue.has(userId) && !this.isUserGame(userId))
        this.queue.add(userId)
      if (this.queue.size >= 2 && !this.isUserGame(userId)){
        let Players = Array.from(this.queue.keys())
        let game: Game = {
          matchId : this.Game.size,
          P1ID: Players[0],
          P2ID: Players[1],
          P1score: 0,
          P2score: 0
        }
        this.Game.add(game)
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
    this.Game.forEach((value)=>{
      console.log('=> '+value.matchId+'  ('+value.P1ID+','+value.P2ID+')')
    })  
  }

  @SubscribeMessage('Update')
  async handleUpdate(@ConnectedSocket() socket:Socket, @MessageBody() msg){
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


}
