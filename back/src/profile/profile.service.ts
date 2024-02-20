import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { UserDto } from 'src/relation/User_dto/user.dto';

@Injectable()
export class ProfileService {
    constructor(private prisma: PrismaService){}

    // async getProfiles(){
    //     console.log('azeazeaze')
    //     const t = await this.prisma.user.findMany({})
    //     return t
    // }

    async getThisUserByLogin(log:string)  {
        const user = await this.prisma.user.findFirstOrThrow({where : {
            login : log,
            },
        })
        
        return user
    }
    async getPlayersInfo(userId: number){
        const user = await this.prisma.user.findUnique({
            where:{
                id: userId
            },select:{
                id: true,
                login:true,
                image: true,
            }
        })
        if (!user)
            throw new Error("user not found")
        return user
    }
    async getUserById(userId: number, myid: number, blockException: boolean){
        if (blockException === true){

            const isblocked = await this.prisma.block.findFirst({
                where:{
                    blockedId: userId,
                    blockedById: myid
                }
            })
            const isblockedBy = await this.prisma.block.findFirst({
                where:{
                    blockedId: myid,
                    blockedById: userId
                }
            })
            if (isblocked || isblockedBy)
            throw new Error("blocked");
        }

        const user = await this.prisma.user.findFirstOrThrow({
            where: {
                id: userId
            }
        })
        const userf = new UserDto;
        userf.id = user.id
        userf.login = user.login
        userf.image = user.image
        userf.name = user.name
        return userf
    }


}

