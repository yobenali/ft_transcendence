import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { ChatService } from 'src/chat/chat.service';
import { Server, Socket } from 'socket.io';
import { ProfileService } from 'src/profile/profile.service';
import { send } from 'process';

type notif={
  type: string // friend invite/game invite
  sendID: number
  receiveID: number
  content: string
}

@WebSocketGateway({namespace:'notifs'})
export class NotifsGateway implements OnGatewayConnection, OnGatewayDisconnect{
  constructor(private chat: ChatService,
    private profile: ProfileService){}
  private userNotifs: Map<string, Set<notif>> = new Map()
  private connected: Map<string, Socket> = new Map()
  @WebSocketServer() server: Server

  handleConnection(client: any, ...args: any[]) {
    let cookie = client.handshake.headers.cookie
    if(!cookie)
      return
    let userID = this.chat.getUserFromSocket(cookie)
    if (!this.connected.has(userID))
      this.connected.set(userID, client)
    if (!this.userNotifs.has(userID))
      this.userNotifs.set(userID, new Set())
  }
  handleDisconnect(client: any) {
    let cookie = client.handshake.headers.cookie
    if(!cookie)
      return
    let userID = this.chat.getUserFromSocket(cookie)
    this.connected.delete(userID)
  }


  @SubscribeMessage('SetNotif')
  async setNotifObj(@ConnectedSocket() client: Socket, @MessageBody() msg){

    if (!client.handshake.headers.cookie)
      return
    let sendID = await this.chat.getUserFromSocket(client.handshake.headers.cookie)
    const user = await this.profile.getUserById(+sendID, +sendID, false)
    const recv = await this.profile.getUserById(+msg.receive, +msg.receive, false)
    // console.log('me=>', user)
    // console.log('recv=>', recv)
    const notif: notif = {
      type: msg.type,
      receiveID: recv.id,
      content: msg.type==='Friend'? 'You have received a friend request from '+user.name
                            : 'You have received a game request from '+user.name,
      sendID: user.id
    }
    //check for Game request too
    // this.userNotifs.get()
    let existing = false
    this.userNotifs.forEach((value)=>{
      value.forEach((value)=>{
        if (value = notif){
          existing = true
        }
      })
    })
    if (this.userNotifs.has(user.id.toString()) && !existing){
      console.log('dkhel end',user.id)
      this.userNotifs.get(user.id.toString()).add(notif)
    }
    if (this.userNotifs.has(recv.id.toString()) && !existing){
      
      console.log('-dkhel end',recv.id)
      this.userNotifs.get(recv.id.toString()).add(notif)
    }


    this.userNotifs.forEach((value, key)=>{
      console.log("user :",key, value)
    })
  }


  @SubscribeMessage('GetNotif')
  async getUSerNotifs(@ConnectedSocket() client:Socket){
    
    const cookie = client.handshake.headers.cookie
    if (!cookie)
      return
    const userID = this.chat.getUserFromSocket(cookie)
    if (this.userNotifs.has(userID)){
      const notifs = new Array()
      
      this.userNotifs.get(userID).forEach((notif)=>{
        console.log('-_-_-_-_-_-.-.-.-.-._.', notif.receiveID, userID)
        if (notif.receiveID === +userID)
          notifs.push(notif)
      })
      console.log('size :', notifs.length)
      console.log('size :', notifs)
        // if (notifs.length > 0)
          this.server.to(client.id).emit('GetNotif', notifs)
        // console.log(this.connected.get(notifs[0].receiveID.toString()).id)
        // this.connected.forEach((value, key)=>{
          // })

          // this.userNotifs.get(userID).forEach((val)=>{
          //   console.log(userID, val)
          //   if (userID == val.receiveID){
          //   }
          //   else
          //   console.log('=>>>>')
          // })
          // if (userID === notifs[0].receiveID){
          //   console.log('notifs==>', notifs)
          // }
          // console.log('=>>>>',notifs)
    }
  }

  
  @SubscribeMessage('deleteNotif')
  async deleteNotif(@ConnectedSocket() client : Socket, @MessageBody() body){
    const cookie = client.handshake.headers.cookie
    if (!cookie)
      return
    const recv = this.chat.getUserFromSocket(cookie)
    let userNotif: notif;
    let i :number = 0;
    let sendID
    this.userNotifs.get(recv).forEach((val)=>{
      if (i == body){
        sendID = val.sendID
        userNotif = val
        this.userNotifs.get(recv).delete(val)
      }
      i++;
    })
    i=0
    this.userNotifs.get(sendID).forEach((val)=>{
      if (val === userNotif)
        this.userNotifs.get(sendID).delete(val)
  
      i++
    })
  }
}
