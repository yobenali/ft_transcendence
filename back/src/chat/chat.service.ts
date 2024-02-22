import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConnectedSocket } from '@nestjs/websockets';
import { copyFileSync } from 'fs';
import { connect } from 'http2';
import { PrismaService } from 'prisma/prisma.service';
import { BanDto, GrpDto, GrpModifDto, JoinDto, MembersDto } from './chat.dto';
import * as argon from 'argon2';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ChatService {
    constructor(private prisma: PrismaService,
        private jwt: JwtService,
        private configService: ConfigService){

    }
    getUserFromSocket(cookies: string){
        // console.log(cookies)
        cookies = cookies.replace('Access-Token=', '')
        
        cookies = cookies.slice(0, cookies.indexOf(";"))
        //TODO ENV
        const user = this.jwt.verify(cookies, {secret: process.env.jwtPWD})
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

    async changeGrpName(room: string, newName: string){
        if (room === newName)
            return 
        const grp = await this.prisma.channel.findFirst({
            where: {
                id: room
            }
        })
        if (!grp)
            return 'grp not found'
        const checkNewName = await this.prisma.channel.findFirst({
            where:{
                id: newName
            }
        })
        if (checkNewName)
            return 'Name already used'
        await this.prisma.channel.update({
            where:{
                id: room
            },data:{
                id: newName
            }
        })
        return 'done'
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
            // console.log(value)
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
        let hashed: string = await argon.hash(grp.code)
        const group = await this.prisma.channel.create({
            data:{
                id : grp.grpName,
                ownerId: grp.ownerID,
                admins: {
                    connect: [{id:grp.ownerID}]
                },
                members: {
                    connect: [{id: grp.ownerID}]
            
                },
                // TODO change
                type: grp.type,
                code : grp.code ? hashed : ''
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
         },include: {
            members: true,
            admins: true
         }
       })
       return grps
    }

    async joinGrp(joinData: JoinDto){
        try{
            let matchinPWD 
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
            if (grp.code.length > 0)
                matchinPWD = await argon.verify(grp.code, joinData.code)
            console.log('====>',matchinPWD)
            if (grp.type === 'PROTECTED' && !matchinPWD){
                throw new Error("Error in code")
            }
            if (grp.type === 'PRIVATE')
                throw new Error("Private grp")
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
        const isMatchin = await argon.verify(grp.code, data.code)
        if (isMatchin)
            return 
        const newHashed = await argon.hash(data.code)
        const modif = await this.prisma.channel.update({
            where: {
                id: data.grpName
            },data:{
                code: newHashed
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
    async changeGrpState(room:string,newState:string,code:string){
        console.log('=>', room, '=>', newState, '=>', code)
        const hashed = await argon.hash(code)
            if (newState === 'PROTECTED' && code.length == 0)
            return 'PROTECTED WITH NO PASSWORD'
        console.log(':'+room)
        const grp = await this.prisma.channel.findFirst({
            where: {
                id: room
            }
        })
        if (!grp){
            console.log('grp not found-0-0-0-0-0-0-0-0-0-0-')
            return 'GRP NOT FOUND'
        }
        if (grp.type === newState)
            return
        if (newState === 'PROTECTED'){

            console.log("====>dekhl hna", )
            await this.prisma.channel.updateMany({
                where:{
                    id: room,
                    
                },data:{
                    type: 'PROTECTED',
                    code: hashed
                }
            })
        }else{
            await this.prisma.channel.update({
                where:{
                    id: room
                },data:{
                    code: '',
                    type: newState === 'PUBLIC'? 'PUBLIC' : 'PRIVATE'
                }
            })
        }
        return 'DONE'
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

    async grpInfo(room:string){
        const grp = await this.prisma.channel.findFirst({
            where:{
                id: room
            },include:{
                admins: {
                    select:{
                        id: true
                    }
                },
                members: {
                    select: {
                        id: true
                    }
                }
            }
        })
        if (!grp)
            return
        return grp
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

    async isMutedInGrp(data: BanDto){
        const isMuted = await this.prisma.mutedGrp.findFirst({
            where:{
                grpName: data.grpName,
                mutedID: data.bannedID
            }
        })
        if (!isMuted)
            return false
        const time = new Date()
        if (time.getTime() > isMuted.muteEnd.getTime()){
            console.log('not muted (need to update banTime)')
            const deletd = await this.prisma.mutedGrp.delete({
                where:{
                    grpName_mutedID:{
                        grpName: data.grpName,
                        mutedID: data.bannedID
                    }
                }
            });
            return data
        }
        else {
            console.log('muted')
            return true
        }
    }

    async muteUserFromGrp(data: BanDto){
        // data.
        if (data.bannedID === data.baningID)
            return 'cant mute urslef'
        const checkRights = await this.prisma.channel.findFirst({
            where: {
                id: data.grpName,
                OR:[
                    {ownerId: data.baningID},{admins: {
                        some: {
                            id: data.baningID
                        }
                    }}
                ]
            }
        })
        if (!checkRights)
            return 'dont have the rights hh'
            //call isMuted
            const usrMute = await this.isMutedInGrp(data)
            console.log(usrMute)
        if (usrMute === true)
            return ('muted')
        else if (usrMute !== false)
        {
            data.banTime = usrMute.banTime
            console.log(usrMute)
            // if ((typeof data.banTime) == Date())
                // data.banTime.setTime(usrMute.muteEnd.getTime())
            // await this.prisma.mutedGrp.update({
            //     where:{
            //         grpName_mutedID:{

            //             grpName: data.grpName,
            //             mutedID: data.bannedID
            //         }
            //     }
            //     ,data: {
            //         muteEnd: usrMute.muteEnd
            //     }
            // })
            // return
        }
        const mute = await this.prisma.mutedGrp.create({
            data: {
                grpName: data.grpName,
                muteEnd: data.banTime,
                mutedID: data.bannedID

            }
        })

        return data
    }
    
    async unbanUserFromGrp(data:BanDto){
        const isBanned = await this.prisma.channel.findFirst({
            where:{
                id: data.grpName,
                banned:{
                    has: data.bannedID
                },
            }
        })
        if (!isBanned)
            return 'not found'
        const banned = isBanned.banned.filter(userId => userId !== data.bannedID)
        const unban = await this.prisma.channel.update({
            where:{
                id: isBanned.id,
            },data:{
                banned:{
                    set: banned
                }
            }
        })
        return 'unbanned'
    }
//jrb meak hdchi a mehdi
    async changeGrpImage(newImg: string, room: string){
        try{

            await new Promise(resolve =>setTimeout(resolve, 1000))
            console.log(room)
            const grp = await this.prisma.channel.findFirst({
                where: {
                    id: room
                }
            })

            console.log(grp)
            if (!grp)
                return 
            let path =  this.configService.get<string>("backURL")+'/user/'+ newImg
            console.log("=>", room)
            console.log("=>", path)
            await this.prisma.channel.update({
                where:{
                    id: room
                },data:{
                    image: path
                }
            })
            console.log("65656565656565")
            return 'update'
        }catch(e)
        {
            return 'grp not found'
        }
    }
    async getRoomUsers(roomName: string){
        const room = await this.prisma.channel.findUnique({
            where:{
                id: roomName
            },select:{
                members: {
                    select: {
                        id: true,
                        image: true,
                        login: true,
                        name: true
                    }
                }
            }
        })
        if (!room)
            return ('room not found')
        else
            return room.members
    }
    async isUserMuted(userId: number, room: string){
        let isMuted = false
        const grp = await this.prisma.mutedGrp.findFirst({
            where: {
                grpName: room,
                mutedID: userId
            }
        })
        if (grp && grp.muteEnd > new Date())
            isMuted = true
        return isMuted
    }

    async addUserToGrp(userId: number, room: string){
        // const grp = this.prisma.channel.findFirst({
        //     where:{
        //         id: room,
        //         type: ''
        //     }
        // })
        console.log('=>', userId, '=>', room)
        const qdd = await this.prisma.channel.update({
            where:{
                id: room
            },data:{
                members:{
                    connect: [{id: userId}]
                }
            }
        })
    }
    async isUserBanned(userId: number, room: string){
        const grp = await this.prisma.channel.findFirst({
            where: {
                id: room,
                banned: {
                    has: userId
                }
            }
        })
        if (grp)
            return true
        return false
    }
}
