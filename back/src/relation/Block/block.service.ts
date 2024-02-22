import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { disconnect } from 'process';
import { ProfileService } from 'src/profile/profile.service';
import { UserDto } from '../User_dto/user.dto'

@Injectable()
export class BlockService {
    constructor(
        private readonly prisma : PrismaService,
        private readonly profile : ProfileService
    ){}

    async blockUser(blckId: number, myId: number){
        if (blckId == myId)
            return 'can\'t block urself ya zbi'
        const blockedUsers = await this.prisma.block.findFirst({
            where:{
                blockedId: blckId ,
                blockedById: myId 
            }
        })
        // console.log(blockedUsers)
        if (!blockedUsers){

            const user = await this.prisma.block.create({
                data: {
                    blockedId: blckId,
                    blockedById: myId
                }
            })
            await this.prisma.user.update({
                where:{
                    id: myId
                },data:{
                    friendOf: {
                        disconnect: [{id: blckId}]
                    },friends: {
                        disconnect: [{id:blckId}]
                    }
                }
            })
            await this.prisma.friendReq.deleteMany({
                where:{
                    OR:[
                        {receiveID: blckId, sendID:myId},{
                        receiveID: myId, sendID: blckId
                        }
                    ],
                    status: "ACCEPTED"
                }
            })
            await this.prisma.user.update({
              where:{
                id: blckId
              },data:{
                friends: {
                    disconnect:[{id: myId}]
                }, friendOf: {
                    disconnect: [{id: myId}]
                }
              }
            })
            // await this.prisma.channel.deleteMany({
            //     where:{
            //         type: "DUO",
            //         members:{
            //             every:{
            //                 id :{
            //                     in :[blckId, myId]
            //                 }

            //             }
            //         }
            //     }
            // })
            console.log("####",user)
            return 'blocked'
        }
    }

    
    async unblockUser(myId: number, blockedId: number){
        const blocked = await this.prisma.block.findFirst({
            where:{
                blockedId: blockedId,
                blockedById: myId
            }
        })
        // console.log("=>", blocked)
        if (blocked){
            const unblock= await this.prisma.block.deleteMany({where: {
                blockedById: blocked.blockedById,
                blockedId: blocked.blockedId 
            }})
            // console.log("=>", unblock)
        }

    }
    
    async blockedUsers(id: number){
        const list = await this.prisma.block.findMany({
            where:{
                blockedById: id
            }
        })
        // console.log(list) 
        let users;
        users = await Promise.all(
            
            list.map(async (value, index): Promise<UserDto> => {
                const user = await this.profile.getUserById(value.blockedId, id, false)
                const friend = new UserDto();
                friend.image = user.image
                friend.login = user.login
                friend.name = user.name
                friend.id = user.id
                //TODO: expand it
                return friend
            })
        ) 
        return users

        // return list
    }
}
