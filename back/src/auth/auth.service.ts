import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService){}
  getHello() {
    return 'Hello World!';
  }


  async checkExistUser(userId: string): Promise<boolean>{
    const user = await this.prisma.user.findUnique({where:{
      id: parseInt(userId)
    }})
    if (user)
      return true;
    return false;
  }
  
  async updateUSerRT(userId:string, rfToken: string): Promise<void> {
    await this.prisma.user.updateMany({
      where : {id: parseInt(userId)},
      data: {
        rt: rfToken
      }
    })
  }

  async createUser(obj: any): Promise<any>{
    // localStorage.setItem('loggedIN', 'tr');
    const user = await this.prisma.user.findUnique({
      where: {
        email: obj.email
        
      },
    });
    if (user){
      return;
    }
    return await this.prisma.user.create({data: {
        email: obj.email,
        name: obj.name,
        login: obj.login,
        id: parseInt(obj.id),
        image: obj.image,
        rt: obj.rt
      }})
      }
    
}
