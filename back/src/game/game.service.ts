import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { Game } from './game.gateway';



@Injectable()
export class GameService {
    constructor(private prisma: PrismaService){}

    async updateMatchData(match: Game){
        await this.prisma.match.create({
            data:{
                P1ID: +match.P1ID,
                P2ID: +match.P2ID,
                P1score: match.P1score,
                P2score: match.P2score,
            }
        })
        await this.prisma.user.updateMany({
            where:{
                id: {
                    in: [match.P1ID, match.P2ID]
                }
            },data:{
                match: { increment: 1},
            }
        })
        await this.prisma.user.update({
            where:{
                id: match.P1ID
            },data:{
                xp:{
                    increment: match.P1ID*15
                }
            }
        })
        await this.prisma.user.update({
            where:{
                id: match.P2ID
            },data:{
                xp:{
                    increment: match.P2ID*15
                }
            }
        })
        if (match.P1score > match.P2score){
            await this.prisma.user.update({
                where:{
                    id: match.P1ID
                },data:{
                    wins:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: match.P2ID
                },data:{
                    loses:{increment: 1}
                }
            })
        }else if (match.P1score < match.P2score){
            await this.prisma.user.update({
                where:{
                    id: match.P1ID
                },data:{
                    loses:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: match.P2ID
                },data:{
                    wins:{increment: 1}
                }
            })
        }else{
            await this.prisma.user.update({
                where:{
                    id: match.P1ID
                },data:{
                    draw:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: match.P2ID
                },data:{
                    draw:{increment: 1}
                }
            })
        }
    }    
}
