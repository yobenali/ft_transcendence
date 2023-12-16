import { PassportStrategy } from "@nestjs/passport";
import {Strategy, ExtractJwt} from 'passport-jwt'
import { Request } from 'express'
import { Injectable, Req, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

type load = {
    sub: number
}
@Injectable()
export class tokenStrat extends PassportStrategy(Strategy, 'jwt'){
    constructor(private prisma: PrismaService){
        super({
            // passReqToCallback: true,
            jwtFromRequest: ExtractJwt
            .fromExtractors([
                (req: Request)=>{
                    return (req.cookies['Access-Token'])}]),
            secretOrKey: 'lmodpas'
        });
    }
    async validate(payload: any) {
        const user = await this.prisma.user.findUnique({
            where: {
                id: +payload
            }
        })
        // throw new UnauthorizedException("azeaze");
        if (user)
            return user;
    }
}