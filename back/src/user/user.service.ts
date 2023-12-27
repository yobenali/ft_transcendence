import { Injectable, UnauthorizedException } from "@nestjs/common";
import { create } from "domain";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class UserService{
    constructor(private prisma: PrismaService){}

async logout(user: number){
    await this.prisma.user.updateMany({
      where: {
        id: user,
    },data:{
        rt: null
    }
})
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

 changeUsername(newName: string, user){
    if (newName != user.name)
    {
        const tt = this.prisma.user.update({
            where:{
                id: user.id
            }, 
            data: {
                name: newName
            }
        })
        return tt
    }
    return
 }

 changeAvatar(newAvatar: string, user){
    if (newAvatar != user.image)
    {
        const tt = this.prisma.user.update({
            where:{
                id: user.id
            }, 
            data: {
                image: newAvatar
            }
        })
        return tt;
    }
    return
 }
}
