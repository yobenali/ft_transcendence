import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Match } from '@prisma/client';
import { match } from 'assert';
import { resolve } from 'path';
import { Server, Socket } from 'socket.io';
import { ChatService } from 'src/chat/chat.service';
import { GameService } from './game.service';
import { threadId } from 'worker_threads';
import { exit } from 'process';

export type Game={
  matchId: number
  P1ID: number
  P2ID: number
  P1score: number 
  P2score: number
  play1Y: number
  play2Y: number
  ballX: number
  ballY: number
  moveXball: number
  moveYball: number
  date?: Date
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
export class GameGateway implements OnGatewayConnection, OnGatewayDisconnect{
  constructor(
    private readonly chat: ChatService,
    private readonly gameService: GameService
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
  private ballSpeed: number = 1;
  private connected: Map<number, Socket> = new Map();
  private queue: Set<number> = new Set();
  private Game: Set<Game> = new Set();
  private inGame: Set<number> = new Set()
  private customs: Map<number,Customs> = new Map()
  private disconected: Map<number, Date> = new Map()
  @WebSocketServer() server: Server

  async handleConnection(client: any, ...args: any[]) {
    // console.log(client.id+' =======')
    if (client.handshake.headers.cookie){
      let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      // let checkExist = false
      // this.connected.forEach((val, key)=>{
      //   if (key == userID)
      //     checkExist = true
      // })
      // if (!checkExist)
        this.connected.set(userID, client)
      // if (this.disconected.has(userID))
        this.disconected.delete(userID)
      if (this.isUserGame(userID))
        this.server.to(this.connected.get(userID).id).emit('isgame', true)
    }

    // this.connected.forEach((value, key)=>{
    //   console.log('***'+value.id+'___')
    // })
  }

  handleDisconnect(client:Socket){
    const cookie = client.handshake.headers.cookie
    if(!cookie)
      return
    let userID = this.chat.getUserFromSocket(cookie)
    
    // if (!this.disconected.has(+userID)){
      // console.log("user is:" , +userID)
      this.disconected.set(userID, new Date())
      this.connected.delete(userID)
      // client.disconnect()
    // }

    // console.log("all disconected:")
    // this.disconected.forEach((val, key)=>{
    //   console.log(">>>>", key)
    // })

  }
  
  getMatch(userID:number):Game{
    let t: Game 
    this.Game.forEach((value)=>{
      
      // console.log("=> ", value, userID)
      if( value.P1ID == userID || value.P2ID == userID){
        // console.log("found in ", value, userID)
        t = value
      }
    })
    // console.log("-*--*-*getMatch returning", t)
    return t
  }


  isUserGame(id : number): boolean{
    let find: boolean = false
    this.Game.forEach((value)=>{
      // console.log(value.P1ID+' '+value.P2ID)
      if (id === value.P1ID || id === value.P2ID)
        find = true
    })  
    return find
  }

  initMatch(match: Game){
    match.ballX = this.ballX
    match.ballY = this.ballY
  }


  @SubscribeMessage('Update')
  async handleUpdate(@ConnectedSocket() socket:Socket, @MessageBody() msg){
    await new Promise(resolve =>setTimeout(resolve, 170))    
    let userId = this.chat.getUserFromSocket(socket.handshake.headers.cookie)
    let match: Game = this.getMatch(userId)
    let disconected : boolean = false
    if (match === undefined || match.P1ID === undefined || match.P2ID === undefined)
      return
      let p1sock
      let p2sock
      this.connected.forEach((value , key)=>{
        // console.log('key', key, 'socket id:', value.id)
        if (key == match.P1ID)
          p1sock = value.id
        if (key == match.P2ID)
          p2sock = value.id
      })
      this.disconected.forEach(async (value, key)=>{
        // console.log("key:", key, "value :", value)
        // if (key == match.P1ID && this.disconected.get(match.P1ID).getTime() +5000 < new Date().getTime()){
          if (key == match.P1ID){
            disconected = true
            let userTime
            
            if (value.getTime() +5000 < new Date().getTime()){
              match.P1score = 0
              match.P2score = 5
              // this.server.to([p1sock, p2sock]).emit('isgame', false)
               await this.gameService.updateMatchData(match)
              //  set as game status not ingame after this
              this.quitGame(socket)
              return
            }else{
                this.server.to(p2sock).emit("Players", {
                'Player1Y': match.play1Y,
                'Player2Y': match.play2Y,
                "ballX": this.ballX,
                "ballY": this.ballY})
                  return 
            }
            
          }else if (key == match.P2ID){
            disconected = true
            if(value.getTime() + 5000 < new Date().getTime()){
              // console.log("key:", key, "value :", value, "time now :",new Date())
              // console.log("match sala 2")
              match.P1score = 5
              match.P2score = 0
              // this.server.to([p1sock, p2sock]).emit('isgame', false)
              await this.gameService.updateMatchData(match)
              this.quitGame(socket)
              return
            }else{
              this.server.to(p1sock).emit("Players", {
                'Player1Y': match.play1Y,
                'Player2Y': match.play2Y,
                "ballX": this.ballX,
                "ballY": this.ballY})
                return 
            }}
            
          })
          if(disconected)
            return 
          // console.log("==-=-=-=-=-=-=-=")
    if (match.date <= new Date())
    {
      if (userId == match.P1ID && this.getMatch(userId) !== undefined){
        await this.gameService.updateMatchData(match)
        this.server.to([p1sock, p2sock]).emit("getMatchResult", {"P1ID": match.P1ID,
          "P2ID": match.P2ID,
          "P1score": match.P1score,
          "P2score": match.P2score})
        this.quitGame(socket)
      }
    }
    match.ballX += match.moveXball*this.ballSpeed
    match.ballY += match.moveYball*this.ballSpeed
    if (match.ballY >= 720-25){
        match.moveYball = -1
      }else if (match.ballY <= 25)
        match.moveYball = 1
      if (match.ballX-14 >= 1480){
        this.initMatch(match)
        match.P1score += 1
        this.server.to([p1sock,p2sock]).emit(
          'UpdateScore', {'P1score': match.P1score,
                          'P2score': match.P2score})
      }
      else if (match.ballX+14 < -400){
        this.initMatch(match)
        match.P2score += 1
        this.server.to([p1sock,p2sock]).emit(
          'UpdateScore', {'P1score': match.P1score,
                          'P2score': match.P2score})
      }

      if (match.ballX - 14 == 35 && match.ballY <= match.play1Y+100 && match.ballY >= match.play1Y-100 ){
        match.moveXball = 1
      }else if (match.ballX+14 == 1080-35 && match.ballY >= match.play2Y-100 && match.ballY < match.play2Y+100){
        match.moveXball = -1
      }
      if (match.ballX-14 >= 1080 || match.ballX+14 < 0){
          this.server.to([p1sock,p2sock]).emit("Players", {
          'Player1Y': match.play1Y,
          'Player2Y': match.play2Y,
          "ballX": this.ballX,
          "ballY": this.ballY})
      }
      else{
        // console.log('P1ID',match.P1ID ,p1sock)
        // console.log('P2ID',match.P2ID ,p2sock)
        this.server.to([p1sock,p2sock]).emit("Players", {
          'Player1Y': match.play1Y,
          'Player2Y': match.play2Y,
          "ballX": match.ballX,
          "ballY": match.ballY})
      }
      
  }

  @SubscribeMessage("Players_ids")
  async getPlayers(@ConnectedSocket() client :Socket){
    let cookie = client.handshake.headers.cookie
    if (!cookie)
      return
    let userID = this.chat.getUserFromSocket(cookie)
    let game : Game = this.getMatch(userID)
    if (game === undefined)
      return
    let P1sock, P2sock
    this.connected.forEach((value, key)=>{
      if (key == game.P1ID)
        P1sock = value.id
      if (key == game.P2ID)
        P2sock = value.id
    })

    this.server.to([P1sock, P2sock]).emit("Players_ids", {'P1ID':game.P1ID, 'P2ID': game.P2ID})
     
  }

  @SubscribeMessage('game')
  async mmm(@ConnectedSocket() socket: Socket, @MessageBody() msg){
    let cookie = socket.handshake.headers.cookie
    if (cookie){
      let userID = this.chat.getUserFromSocket(cookie)
      if (this.isUserGame(userID) === true){
      // console.log('=)=)==)=)=)=)=)=)=)=')

        let match = this.getMatch(userID)
        let P1sock, P2sock
        this.connected.forEach((value, key)=>{
          if (key == match.P1ID)
            P1sock = value.id
          if (key == match.P2ID)
            P2sock = value.id
        })
        this.server.to([P1sock, P2sock]).emit("Players",{
            "Player1Y": this.play1Y,
            "Player2Y": this.play2Y,
            'ballX': this.ballX,
            'ballY': this.ballY
          })
      }
    }
  }

  @SubscribeMessage("getCustoms")
  async getCustomizations(@ConnectedSocket() client: Socket){
    let cookie = client.handshake.headers.cookie
    if (cookie){
      let userId = this.chat.getUserFromSocket(cookie)
      let match:Game = this.getMatch(+userId)
      if (match === undefined || match.P1ID === undefined || match.P2ID === undefined)
        return 
      let customs = this.customs.get(match.matchId)
      if (customs !== undefined && customs.P1BallColor !== undefined 
        && customs.P2BallColor !== undefined){
          // console.log('ur customs: '+customs.P1BallColor+' '+customs.P2BallColor)
          let P1sock, P2sock
          this.connected.forEach((value, key)=>{
            if (key == match.P1ID)
              P1sock = value.id
            if (key == match.P2ID)
              P2sock = value.id
          })
          if (userId == match.P1ID){

            this.server.to(P1sock)
            .emit('getCustoms',
            {'ballColor': customs.P1BallColor,
            "P1PaddleColor": customs.P1PaddleColor,
            "P2PaddleColor": customs.P2PaddleColor,
            "map": customs.P1map,
            "P1ID": match.P1ID,
            "P2ID": match.P2ID  
          })
          }else if (userId == match.P2ID){

            this.server.to(P2sock)
            .emit('getCustoms', {
              'ballColor': customs.P2BallColor,
              "P1PaddleColor": customs.P1PaddleColor,
              "P2PaddleColor": customs.P2PaddleColor,
              "map": customs.P2map,
              "P1ID": match.P1ID,
              "P2ID": match.P2ID
            })
          }
        }
    }
  }

  @SubscribeMessage("readyForGame")
  async setCustomsData(
    @ConnectedSocket() client:Socket,
    @MessageBody() body){
      console.log("=======started here with",body)
      if (client.handshake.headers.cookie){
        let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
        let match: Game= this.getMatch(+userID)
        console.log("====>readyforGame received",body)
        if (match.P1ID == userID){
          let hasMatchID = false
          this.customs.forEach((value, key)=>{
            if (key == match.matchId)
                hasMatchID = true
          })
          if(hasMatchID){
            console.log("==2st P1")
            let tmp = this.customs.get(match.matchId)
            tmp.P1BallColor = body.ballColor
            tmp.P1PaddleColor = body.paddleColor
            tmp.P1map = body.map
            this.customs.delete(match.matchId)
            this.customs.set(match.matchId, tmp)
            console.log("data set at 1st by P1:", tmp)
          }else{
            console.log("==1st P1")
            let data : Customs={
              matchId: match.matchId,
              P1BallColor: body.ballColor,
              P1PaddleColor: body.paddleColor,
              P1map: body.map 
            }
            console.log("data set at 1st by P1:", data)
            this.customs.set(match.matchId, data)
          }
          
          console.log("hadi l custom mn 1",this.customs.get(match.matchId))
        }else if (match.P2ID == userID){
          let hasMatchID = false
          this.customs.forEach((value, key)=>{
            if (key == match.matchId)
                hasMatchID = true
          })
          if (hasMatchID){
            console.log("==2st P2")
            let tmp = this.customs.get(match.matchId)
            tmp.P2BallColor = body.ballColor
            tmp.P2PaddleColor = body.paddleColor
            tmp.P2map = body.map
            this.customs.delete(match.matchId)
            this.customs.set(match.matchId, tmp)
          }else{
            console.log("==1st P2")
            let data:Customs={
              matchId: match.matchId,
              P2BallColor: body.ballColor,
              P2PaddleColor: body.paddleColor,
              P2map: body.map
            }
            this.customs.set(match.matchId, data)
          }
          console.log("hadi l custom mn 2",this.customs.get(match.matchId))
        }
        
        let customs = this.customs.get(match.matchId)
        console.log("customs====>",customs)
        // this.customs.forEach((value, key)=>{
        //   console.log('key: ', key, 'value :',value)
        // })
          if(customs !== undefined && customs.P1BallColor !== undefined 
            && customs.P2BallColor !== undefined){
            // match
            let P1sock
            let P2sock
            this.connected.forEach((value, key)=>{
              if (key == match.P1ID)
              P1sock = value
            else if (key == match.P2ID)
            P2sock = value
          // console.log("==> key : ", key,' value : ',value.id)
        })
        console.log('p1 sock:', P1sock.id, 'p2 sock:', P2sock.id)
        console.log('ur customs: '+customs.P1map+' '+customs.P2map)
            this.server.to(P1sock.id)
            .emit('getCustoms',
                   {'ballColor': customs.P1BallColor,
                    "P1PaddleColor": customs.P1PaddleColor,
                    "P2PaddleColor": customs.P2PaddleColor,
                    "map": customs.P1map,
                    "P1ID": match.P1ID,
                    "P2ID": match.P2ID})
            this.server.to(P2sock.id)
            .emit('getCustoms', {
                'ballColor': customs.P2BallColor,
                "P1PaddleColor": customs.P1PaddleColor,
                "P2PaddleColor": customs.P2PaddleColor,
                "map": customs.P2map,
                "P1ID": match.P1ID,
                "P2ID": match.P2ID
            })
            // TODO set INGAME
            this.gameService.setInGame(match, true)
            match.date = new Date(Date.now()+60*1000)
          }
        }
      // console.log("======ended here========")
  }

  @SubscribeMessage("getTime")
  async getMatchTime(@ConnectedSocket() client: Socket){
    let cookie = client.handshake.headers.cookie
    if (cookie){
      let userId = this.chat.getUserFromSocket(cookie)
      let Game : Game = this.getMatch(userId)
      if (Game == undefined || Game.P1ID == undefined || Game.P2ID == undefined)
      return
      // console.log('game instance in getTime:', Game.P1ID, typeof Game.P1ID, Game.P2ID, typeof Game.P2ID)
      let p1sock
      let p2sock
      this.connected.forEach((value, key)=>{
        if (key == Game.P1ID)
          p1sock = value.id
        if (key == Game.P2ID)
          p2sock = value.id
        })
      this.server.to([p1sock,p2sock]).emit('getTime', Game.date)
      // console.log('======')
    }
  }

  @SubscribeMessage("quitGame")
  async forceQuitGame(@ConnectedSocket() client: Socket){
    if (!client.handshake.headers.cookie)
      return 
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    this.Game.forEach((value)=>{
      if (userId == value.P1ID || userId == value.P2ID){
        let p1sock
        let p2sock
        this.connected.forEach((sock , key)=>{
          // console.log('key', key, 'socket id:', value.id)
          if (key == value.P1ID)
            p1sock = sock.id
          if (key == value.P2ID)
            p2sock = sock.id
        })

        this.server.to([p1sock, p2sock]).emit('isgame', false)
          //ADD MATCH DATA AND STUFF...
          if (userId == value.P1ID)
          {
            value.P1score = 0
            value.P2score = 5
          }else{
            
            value.P1score = 5
            value.P2score = 0
          }
          this.gameService.updateMatchData(value)
          this.customs.delete(value.matchId)
          this.gameService.setInGame(value, false)
        this.Game.delete(value)
      }
    })
  }



  async quitGame(@ConnectedSocket() client: Socket){
    if (!client.handshake.headers.cookie)
      return 
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    this.Game.forEach((value)=>{
      if (userId == value.P1ID || userId == value.P2ID){
        let p1sock
        let p2sock
        this.connected.forEach((sock , key)=>{
          // console.log('key', key, 'socket id:', value.id)
          if (key == value.P1ID)
            p1sock = sock.id
          if (key == value.P2ID)
            p2sock = sock.id
        })

        this.server.to([p1sock, p2sock]).emit('isgame', false)
          //ADD MATCH DATA AND STUFF...
          this.customs.delete(value.matchId)
          this.gameService.setInGame(value, false)
        this.Game.delete(value)
      }
    })
  }

  @SubscribeMessage('isgame')
  async isGame(@ConnectedSocket() client:Socket){
    if (!client.handshake.headers.cookie)
      return 
    let userId = this.chat.getUserFromSocket(client.handshake.headers.cookie)
    let find: boolean = false
    this.Game.forEach((value)=>{
      if (userId == value.P1ID || userId == value.P2ID)
        find = true
    })
    // console.log("isGame result :", find)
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
        this.queue.delete(Players[0])
        this.queue.delete(Players[1])
        let game: Game = {
          matchId : this.Game.size,
          P1ID: Players[0],
          P2ID: Players[1],
          P1score: 0,
          P2score: 0,
          ballX: this.ballX,
          ballY: this.ballY,
          play1Y: this.play1Y,
          play2Y: this.play2Y,
          moveXball: this.moveXball,
          moveYball: this.moveYball
        }
        this.Game.add(game)

        await new Promise(resolve =>setTimeout(resolve, 2000))
        this.server.to([this.connected.get(game.P1ID).id,
              this.connected.get(game.P2ID).id]).emit('isgame', true)
      }
    }
    // console.log('players in Q: ')
    // this.queue.forEach((value)=>{
    //   console.log('=> '+value)
    // })
    // console.log('players in game: ')
    // this.Game.forEach((value)=>{
    //   console.log('=> '+value.matchId+'  ('+value.P1ID+','+value.P2ID+')')
    // })  
  }

  @SubscribeMessage('StartGameInvit')
  async startGameFromInvite(@ConnectedSocket() client, @MessageBody() msg){
    // console.log('=====started here=====',msg)
    let sendID : number = +msg.sendID 
    let receiveID : number = +msg.receiveID
    let game: Game = {
      matchId : this.Game.size,
      P1ID: sendID,
      P2ID: receiveID,
      P1score: 0,
      P2score: 0,
      ballX: this.ballX,
      ballY: this.ballY,
      play1Y: this.play1Y,
      play2Y: this.play2Y,
      moveXball: this.moveXball,
      moveYball: this.moveYball
    }
    this.Game.add(game)
    this.connected.forEach((value , key)=>{
      if(key == msg.sendID){
        this.server.to(value.id).emit('isgame', true)
          }
      if (key == msg.receiveID)
        this.server.to(value.id).emit('isgame', true)
        })
      // console.log('=====ended here =====')

  }

  @SubscribeMessage('UpdatePlayersY')
  async updatePlayers(@ConnectedSocket() playerSocket: Socket, @MessageBody() msg){
    let cookie = playerSocket.handshake.headers.cookie
    let userID = this.chat.getUserFromSocket(cookie)
    let match: Game = this.getMatch(userID)
    if (match === undefined){
      // console.log('mkynch')
      return
    }
    let p1sock, p2sock
    this.connected.forEach((val, key)=>{
      if (key == match.P1ID)
        p1sock = val.id
      if (key == match.P2ID)
        p2sock = val.id
    })    
    if (match.P1ID !== undefined && match.P2ID!==undefined){
      if (playerSocket.id == p1sock){
        if (msg === 'moveUp' && match.play1Y -100 > 25 )
          match.play1Y -= 10
        else if (msg === 'moveDown' && match.play1Y +100 < 700)
          match.play1Y += 10
      }else if (playerSocket.id == p2sock){
        if (msg === 'moveUp' && match.play2Y -100 > 25)
          match.play2Y -= 10
        else if (msg == 'moveDown' && match.play2Y +100 < 700)
          match.play2Y += 10
      }
    }
  }

}
