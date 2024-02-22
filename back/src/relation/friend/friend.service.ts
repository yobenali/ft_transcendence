import { Injectable } from '@nestjs/common';
import { throws } from 'assert';
import { validateHeaderName } from 'http';
import { type } from 'os';
import { PrismaService } from 'prisma/prisma.service';
import { ProfileService } from 'src/profile/profile.service';
import { UserDto } from '../User_dto/user.dto'

@Injectable()
export class FriendService {
    constructor(private prisma: PrismaService,
                private profile: ProfileService){}
                
    
    async sendRequest(user, me){
        const checkUser = await this.prisma.friendReq.findFirst({
            where: {
                OR:[
                    {
                        sendID: me.id,
                        receiveID: user.id
                    },{
                        sendID: user.id,
                        receiveID: me.id
                    }
                ]
            }
        })
        console.log("==>***", checkUser)
        if (!checkUser){
            await this.prisma.friendReq.create({
                data: {
                    sendID: me.id,
                    receiveID:  user.id
                }
            }).then((rsp)=>{
                console.log("==>", rsp)
            }).catch((err)=>{
                console.log("==>", err)
            })
        }else
            return 'request is pending'
    }
    async getAllFriendRequests(id: number){
        const rsp = await this.prisma.friendReq.findMany({
            where: {
                receiveID: id
            }
        })
        let users;
        users = await Promise.all(
            
            rsp.map(async (value, index)=> {
            
                const user = await this.profile.getUserById(value.sendID, id, false)
                const friend = new UserDto();
                friend.image = user.image
                friend.login = user.login
                friend.name = user.name
                friend.id = user.id
                //TODO: expand it
                const status = value.status  
                return {status
                    , ...friend }
            })
        ) 
        return users

    }
    async acceptFriendReq(user : UserDto, me){
        const reqStatus = await this.prisma.friendReq.updateMany({
            where:{
                receiveID :  me.id,              
                sendID : user.id
            },
            data:{
                status : "ACCEPTED"
            }
        })
        if (reqStatus.count == 0)
            throw new Error('Friend request not found')
        console.log('>', reqStatus)
        const addedUser = await this.prisma.user.update({
            where:{
                id: me.id
            },
            data:{
                friends:{
                    connect: [{id: user.id}]
                }
            }
        })
        //TODO create channel to send/receive msg    
        const channel = await this.prisma.channel.create({
            data: {
                members:{
                    connect:[{id: me.id},{id: user.id}]
                }
            }
        })
    }

    async refuseReq(me: UserDto, friend: UserDto){
        const req = await this.prisma.friendReq.findFirst({
            where:{
                    sendID: friend.id,
                    receiveID: me.id
 
            }
        })
        const refused = await this.prisma.friendReq.delete({
            where:{
                id: req.id
            }
        })
        // return req
    }

    async getUserFriend(usrId:number){
        const user = await this.prisma.user.findMany({
            where:{
                id: usrId
            },include:{
                friends:{
                    select: {
                        id: true
                    }
                }
            }

            }
        )        
        let friends;
        user.forEach(async(user, value,array)=>{
            friends = array[value].friends
        })
        let friends1
        const user1 = await this.prisma.user.findMany({
            where:{
                id: usrId
            },include:{
                friendOf:{
                    select: {
                        id: true,
                    }
                }
            }
            
        })
        
        user1.forEach((user, value, array)=>{
            friends1 = array[value].friendOf
        })
        friends1.forEach((value)=>
        friends.push(value)
        )

        return friends
        
    }

    async removeFriend(friend, me){

        const friends = await this.getUserFriend(me.id)
        console.log('===>', friends)
        let removed 
        friends.forEach((value)=>{
            if (friend.id ===  value.id)
                removed = friend
        })
        console.log(removed)
        await this.prisma.user.update({
            where:{
                id: me.id
            },data:{
                friends:{
                    disconnect: [{id: removed.id}]
                }
            }
        })
        await this.prisma.user.update({
            where:{
                id: removed.id
            },data:{
                friends:{
                    disconnect: [{id: me.id}]
                }
            }
        })
        await this.prisma.friendReq.deleteMany({
            where:{OR:[
                {
                    receiveID: me.id,
                    sendID: removed.id,
                },{
                    receiveID: removed.id,
                    sendID: me.id
                }
            ]}
        })
        await this.prisma.channel.deleteMany({
            where:{
                type: "DUO",
                members:{
                    every:{
                     id: {
                        in: [friend.id, me.id]
                     }
                    }
                }
            }
        })
            
    }
    async isFriendReqPending(meID: number, userID:number){
        const req = await this.prisma.friendReq.findFirst({
            where:{
                OR:[
                    {
                        receiveID: meID,
                        sendID: userID
                    },{
                        receiveID: userID,
                        sendID: meID
                    }
                ],
                status: "PENDING"
            }
        })
        if (!req)
            return false
        return true

    }
}
