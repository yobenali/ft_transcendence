import { PassportStrategy } from "@nestjs/passport";
import {Strategy, ExtractJwt} from 'passport-jwt'
import { request, Request, Response } from 'express'
import { Injectable, Req, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

@Injectable()
export class tokenStrat extends PassportStrategy(Strategy, 'jwt'){
    constructor(private prisma: PrismaService){
        super({
            // passReqToCallback: true,
            jwtFromRequest: ExtractJwt
            .fromExtractors([
                (req: Request, res: Response)=>{
                    const cookie = req.cookies['Access-Token']
                    console.log('=>', cookie)
                    // if (cookie)
                        return (cookie)
                    // return null
                    // throw new UnauthorizedException("token not found")
                        }]),
                        secretOrKey: 'lmodpas'
                    });
                }
        async validate(payload: any) {
            console.log('this is the payload : ', payload)
            const user = await this.prisma.user.findFirst({
            where: {
                id: +payload
            }
        })
        if (!user) 
            throw new UnauthorizedException('Invalid token or user not found')
        return user;
    }
}