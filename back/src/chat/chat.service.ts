import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConnectedSocket } from '@nestjs/websockets';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class ChatService {
    constructor(private prisma: PrismaService,
        private jwt: JwtService){

    }
    getUserFromSocket(cookies: string){
        // console.log(cookies)
        cookies = cookies.replace('Access-Token=', '')
        
        cookies = cookies.slice(0, cookies.indexOf(";"))
        //TODO ENV
        const user = this.jwt.verify(cookies, {secret: 'lmodpas'})
        return user
    }
    //click on friend should create a channel in db and socket room
    async joinChannel(sendID, receiveID){
        let channel;
        channel = await this.getChannelID(sendID, receiveID)
        if (!channel)
        {
            channel = await this.prisma.channel.create({
                data: {
                    members: {
                        connect: [{id:parseInt(sendID)}, {id: parseInt(receiveID)}]
                    }
                }
            })
        }
        console.log("=>0",channel)
    }

    async getChannels(userId:  string){
        const channels = await this.prisma.channel.findMany({
            where: {
                members: {
                    some:{
                        id: parseInt(userId)
                    }
                 }
            }
        })
        // console.log(channels,' <==> ')
        return channels
    }
    async getChannelID(sendID: string,receiveID: string){
        const channel = await this.prisma.channel.findFirst({
                where:{
            members: {
                every: {
                    id: {in:[ parseInt(sendID),parseInt(receiveID)]}
                }
            }            
        }}
        )
        if (channel)
            return channel
        return
    }

    async createMsg(channelID: string,
        sendID: number,
        msg: string){
            //TODO TAR9AA3
            if (!channelID)
                return 
            const message = await this.prisma.message.create({
                data: {
                    authorID:  parseInt(sendID.toString()),
                    room: channelID,
                    content: msg
                }
            })
    }
}
