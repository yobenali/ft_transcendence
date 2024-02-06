import { Injectable } from '@nestjs/common';
import { stat } from 'fs';
import { PrismaService } from 'prisma/prisma.service';
import { authenticator } from 'otplib';
import {toFileStream} from 'qrcode'
import { Response } from 'express'
@Injectable()
export class dfaService {
    constructor(private prisma: PrismaService){}

    async update2FA(state:boolean, userId:string) :Promise<void> {
        await this.prisma.user.update({
            where:{
                id: parseInt(userId),
            },
            data:{
                is2fa: state
            }
        }).catch((err)=>{
            console.log(err)
        })
    }

    generateSecret(user){
        const secret = authenticator.generateSecret();
        console.log(secret)
        const path = authenticator.keyuri(user.email, 'test', secret)
        console.log(path)
        return {
            secret,
            path
        }
    }
    
    generateQr(steam: Response, path){
        const qrCodeOptions = {
            errorCorrectionLevel: 'H',
            margin: 1,
            color: {
              dark: 'rgba(0, 0, 0, 0)', 
              light: 'rgba(0, 0, 0, 0)',
            },
          };
        return toFileStream(steam, path)
        // console.log(apah)
        // const token:string = "078573"
        // const tt = authenticator.verify({token, secret})
        // console.log(tt)

    }
    validate(code , user){
        console.log('=>', user)
        return authenticator.verify({
            token: code,
            secret: user
        })
    }

    async is2FA(userID: number){
        const user = await this.prisma.user.findUnique({where:{
            id: userID
        }})
        return user.is2fa
    }
}
