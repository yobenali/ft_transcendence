import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConnectedSocket } from '@nestjs/websockets';
import { copyFileSync } from 'fs';
import { connect } from 'http2';
import { PrismaService } from 'prisma/prisma.service';
import { BanDto, GrpDto, GrpModifDto, JoinDto } from './chat.dto';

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

    async fetchRoomMsg(roomID : string){
        const msg = await this.prisma.message.findMany({
            where: {
                room: roomID
            }
        })
        
        const msgs = msg.map((value)=>{
            console.log(value)
            return { sendID: value.authorID,
                roomName: value.room,
                msg: value.content
            }
        })
        return msgs
    }

    async createGroup(grp: GrpDto){
        const grp_exist = await this.prisma.channel.findUnique({
            where: {
                id: grp.grpName
            }
        })
        if (grp_exist)
            return 'grp exists'
        const group = await this.prisma.channel.create({
            data:{
                id : grp.grpName,
                image: grp.grpImg,
                ownerId: grp.ownerID,
                admins: {
                    connect: [{id:grp.ownerID}]
                },
                members: {
                    connect: [{id: grp.ownerID}]
            
                },
                type: grp.code ? 'PRIVATE' : 'PUBLIC',
                code : grp.code ? grp.code : ''
            }
        })
    }

    async getUserGrps(userId: number){
       const grps = await this.prisma.channel.findMany({
         where: {
           members:{
              some: {
                id: userId
             }
           },
           type: {
             not: 'DUO'
           }
         }
       })
       return grps
    }

    async joinGrp(joinData: JoinDto){
        try{
            if (joinData.code == undefined)
                joinData.code = ""
            
            const grp = await this.prisma.channel.findUniqueOrThrow({
                where:{
                    id : joinData.grpName
                }
            })
            grp.banned.forEach((value)=>{
                if (value == joinData.joininID)
                    throw new Error("banned from this grp")
            })
                
            if (grp.type === 'PRIVATE' && joinData.code !== grp.code){
                throw new Error("Error in code")
            }
            const joined = await this.prisma.channel.update({
                where: {
                    id: grp.id
                },
                data: {
                    members: {
                        connect: [{id: joinData.joininID}]
                    }
                }
            })
        }catch (e){
            return e.message
        }
    }

    async changePassword(data: GrpModifDto){
      console.log('=>', data.ownerID)
      console.log('=>', data.code)
      console.log('=>', data.grpName)
      try{
        const grp = await this.prisma.channel.findUniqueOrThrow({
            where: {
                id: data.grpName
            }
        })
        if (grp.type !== 'PRIVATE'){
            throw new Error('GROUP NOT PRIVATE')
        }
        if (grp.ownerId != data.ownerID){
            throw new Error('NOT OWNER OF GROUP')
        }
        if (grp.code === data.code)
            return 
        const modif = await this.prisma.channel.update({
            where: {
                id: data.grpName
            },data:{
                code: data.code
            }
        })
      }catch(e){
        return e.message
      }
    }

    async removePassword(data: GrpModifDto){
      console.log('=>', data)
      try{
        const grp = await this.prisma.channel.findUniqueOrThrow({
            where: {
                id: data.grpName
            }
        })
        if (grp.ownerId !== data.ownerID)
            throw new Error('NOT OWNER')
        if (grp.type === 'PRIVATE'){
            const modif = await this.prisma.channel.update({
                where: {
                    id : grp.id
                },data:{
                    code: '',
                    type: 'PUBLIC'
                }
            })
        }
      }catch(e){
            return e.message
      }

    }

    //TODO to test
    async addUserAsAdmin(usr: GrpModifDto){
      try{
          const isAdmin = await this.prisma.channel.findFirst({
              where: {
                  id: usr.grpName,
                  admins: {
                      some: {
                          id:  usr.joininID
                        }
                    },
                }
            })
            if (isAdmin)
            return
            const isOwner = await this.prisma.channel.findFirst({
                where:{
                    id: usr.grpName,
                    ownerId: usr.ownerID
                }})
            if (!isOwner)
                return 'Not group owner'
            const grp = await this.prisma.channel.update({
                where:{
                        id: usr.grpName
                    },data:{
                            admins:{
                                    connect: [{id: usr.joininID}]
                    }}})
      }catch(e){
          console.log(e.message)
        return 'CAN\'T ADD USER TO ADMIN'
      }
    }

    //user passed as joininID is no longer member/admin
    async quitChannel(data: GrpModifDto){
        const channel = await this.prisma.channel.findFirst({
            where:{
                id: data.grpName,
                members: {
                    some:{
                        id: data.joininID
            }}}})
        if (!channel){
            console.log("makaynch had channel")
            return
        }
        const user = await this.prisma.user.update({
            where:{
                id: data.joininID
            },data:{
                adminAt: {
                    disconnect: [{id: data.grpName}]
                },
                channel:{
                    disconnect : [{id : data.grpName}]
                }
            }
        })
    }
    async kickUser(data:BanDto){
        if (data.baningID === data.bannedID)
            return 'can\'t ban '
        const getGrp = await this.prisma.channel.findFirst({
            where: {
                id: data.grpName
            },include:{
                members : {
                    select: {
                        id: true
                    }
                },
                admins: {
                    select : {
                        id: true
                    }
                }
            }
        })
        //cant ban grp owner
        if (data.bannedID === getGrp.ownerId)
            return 'Grp owner can\'t be banned'
        const isBaninAdmin = getGrp.admins.filter((value)=> {
            if (value.id == data.baningID)
                return value
        })
        //cant ban if not admin
        if (isBaninAdmin.length == 0)
            return 'You don\'t have the right to kick'
        const isBannedAdmin = getGrp.admins.filter((value)=> {
            if (value.id == data.bannedID)
                return value
        })
        //cant ban admins if not grp owner
        console.log(isBaninAdmin.length, '==', isBannedAdmin.length, '===')
        if (isBannedAdmin.length != 0 && isBaninAdmin.length != 0 && getGrp.ownerId !== data.baningID)
            return "can\'t ban an admin"
        const kick = await this.prisma.user.update({
            where:{
                id: data.bannedID
            },data: {
                channel: {
                    disconnect: [{id: data.grpName}]
                },adminAt:{
                    disconnect: [{id: data.grpName}]
                }
            }
        })

    }
    async banUserFromGrp(data: BanDto){
        // console.log(data)
        const group = await this.prisma.channel.findFirst({
            where:{
                id: data.grpName,
                banned: {
                    has: data.bannedID
                }                    
            }
        })
        if (group)
            return 'user already banned'
        const grp = await this.prisma.channel.findFirst({
            where: {
                id: data.grpName
            },include:{
                members : {
                    select: {
                        id: true
                    }
                },
                admins: {
                    select : {
                        id: true
                    }
                }
            }
        })
        //cant ban grp owner
        if (data.bannedID === grp.ownerId)
            return 'Grp owner can\'t be banned'
        const isBaninAdmin = grp.admins.filter((value)=> {
            if (value.id == data.baningID)
                return value
        })
        //cant ban if not admin
        if (isBaninAdmin.length == 0)
            return 'You don\'t have the right to kick'
        const isBannedAdmin = grp.admins.filter((value)=> {
            if (value.id == data.bannedID)
                return value
        })
        //cant ban admins if not grp owner
        console.log(isBaninAdmin.length, '==', isBannedAdmin.length, '===')
        if (isBannedAdmin.length != 0 && isBaninAdmin.length != 0 && grp.ownerId !== data.baningID)
            return "can\'t ban an admin"
        await this.prisma.user.update({
            where:{
                id: data.bannedID
            },data: {
                channel: {
                    disconnect: [{id: data.grpName}]
                },adminAt:{
                    disconnect: [{id: data.grpName}]
                }
            }
        })        
        await this.prisma.channel.update({
            where: {
                id: data.grpName,       
            },data:{
                banned: {
                    push: data.bannedID
                }
            }
        })
        return data
    }
}
