import { OnGatewayConnection, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from 'src/chat/chat.service';

@WebSocketGateway({namespace: 'game'})
export class GameGateway implements OnGatewayConnection{
  constructor(
    private readonly chat: ChatService
  ){

  }
  private connected: Map<string, Socket> = new Map();
  private queue: Set<number> = new Set();
  @WebSocketServer() server: Server

  async handleConnection(client: any, ...args: any[]) {
    console.log(client.id+' =======')
    if (client.handshake.headers.cookie){
      let userID = this.chat.getUserFromSocket(client.handshake.headers.cookie)
      this.connected.set(userID, client)
    }
    this.connected.forEach((value, key)=>console.log('***'+value.id+'***'))
  }

  @SubscribeMessage('JoinQueue')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }
}
