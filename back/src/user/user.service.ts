import { Injectable } from "@nestjs/common";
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
}
