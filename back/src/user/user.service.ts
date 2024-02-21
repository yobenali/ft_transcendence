import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { create } from "domain";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class UserService{
    constructor(private prisma: PrismaService,
        private configService: ConfigService){}

async logout(user: number){
    const userCheck = await this.prisma.user.findFirst({
        where:{
            id: user
        }
    })
    await this.prisma.user.updateMany({
      where: {
        id: user,
    },data:{
        rt: null,
        userState: 'DISCONNECTED',
    }
})
}

async getStatus(userId: number){
    const status = await this.prisma.user.findFirst({
        where:{
            id: userId
        },select:{
            userState: true
        }
    })
    return status
}
async setBio(userId: number, Bio: string)
{
    const user = await this.prisma.user.update({
        where:{
            id: userId
        },data:{
            bio: Bio
        }
    })
}

async getBio(userId: number){
    const user = await this.prisma.user.findFirst({
        where:{
            id: userId
        }
    })
    // console.log(usefc(r)
    return user.bio
}
async setFirstLogOff(userID: number){
    const user = await this.prisma.user.update({
        where:{
            id: userID
        },data:{
            isFirstLog: false
        }
    })
}

async getIs1stLog(userID: number){
    const Log = await this.prisma.user.findUnique({where:{
        id: userID
    }})
    return Log.isFirstLog
}

 async set2FACode(code:string, user) {
    await this.prisma.user.update({
        where: {
            id: user.id
        },
        data:{
            code2fa: code
        }
    })
 }

 async changeUsername(newName: string, user){
    const userCheck = await this.prisma.user.findFirst({
        where:{
            login: newName
        }
    })
    if (userCheck)
        throw new Error("Username already exists")
    if (newName != user.name)
    {
        const tt = this.prisma.user.update({
            where:{
                id: user.id
            }, 
            data: {
                login: newName
            }
        })
        return tt
    }
    return
 }

 changeAvatar(newAvatar: string, user){
    if (newAvatar != user.image){
        //TODO : GET PATH FROM ENV
        let path = this.configService.get<string>("backURL") +'/user/'+newAvatar
        console.log('=>',path)
        const tt = this.prisma.user.update({
            where:{
                id: user.id
            }, 
            data: {
                image: path
            }})
        return tt;
    }
    return
 }
 async  deleteUserFromDb(userId:number){
    const find = await this.prisma.user.findFirst({
        where:{
            id:userId
        }
    
    })
    if (!find)
        return 'cant find corresponding user'
    const deleted = await this.prisma.user.deleteMany({
        where:{
            id: userId,
            
        }
    })
 }
}