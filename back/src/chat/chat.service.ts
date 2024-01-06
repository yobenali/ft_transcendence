import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'prisma/prisma.service';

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
}
