import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService){}
  getHello() {
    return 'Hello World!';
  }

  async createUser(obj: any): Promise<any>{
    // localStorage.setItem('loggedIN', 'tr');
    const user = await this.prisma.user.findUnique({
      where: {
        email: obj.email
        
      },
    });
    if (!user){
      return await this.prisma.user.create({data: {
        email: obj.email,
        name: obj.name,
        login: obj.login,
        id: parseInt(obj.id),
        image: obj.image,
        at: obj.token,
        rt: obj.rfsh
      }})
      }
    }
    return;
}
