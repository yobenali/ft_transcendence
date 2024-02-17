import { Injectable } from '@nestjs/common';
import { Match } from '@prisma/client';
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
                    in: [+match.P1ID, +match.P2ID]
                }
            },data:{
                match: { increment: 1},
                xp: { increment: 10}
            }
        })
        await this.prisma.user.update({
            where:{
                id: +match.P1ID
            },data:{
                xp:{
                    increment: match.P1score*15
                },scored:{
                    increment: match.P1score
                }
            }
        })
        await this.prisma.user.update({
            where:{
                id: +match.P2ID
            },data:{
                xp:{
                    increment: match.P2score*15
                },scored:{
                    increment: match.P2score
                }
            }
        })
        if (match.P1score > match.P2score){
            await this.prisma.user.update({
                where:{
                    id: +match.P1ID
                },data:{
                    wins:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: +match.P2ID
                },data:{
                    loses:{increment: 1}
                }
            })
        }else if (match.P1score < match.P2score){
            await this.prisma.user.update({
                where:{
                    id: +match.P1ID
                },data:{
                    loses:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: +match.P2ID
                },data:{
                    wins:{increment: 1}
                }
            })
        }else{
            await this.prisma.user.update({
                where:{
                    id: +match.P1ID
                },data:{
                    draw:{increment: 1}
                }
            })
            await this.prisma.user.update({
                where:{
                    id: +match.P2ID
                },data:{
                    draw:{increment: 1}
                }
            })
        }
    }  
    async getGameHistory(userID: number){
        const games = await this.prisma.match.findMany({
            where:{
                OR: [{P1ID: userID}, {P2ID: userID}]
            },include: {
                P1: {
                    select: {
                        image: true,
                        id: true,
                        login: true
                    }
                },P2:{
                    select:{
                        image: true,
                        id: true,
                        login: true 
                    }
                }
            },
        })
        return games
    }
    
    async setInGame(match: Game, stat: boolean){
        await this.prisma.user.update({
            where: {
                id: +match.P1ID
            },data:{
                userState: stat? 'INGAME':'ONLINE' 
            }
        })
        await this.prisma.user.update({
            where: {
                id: +match.P2ID
            },data:{
                userState: stat? 'INGAME':'ONLINE'
            }
        })
    }

    async getPlayerStats(userID: number){
        const stats = await this.prisma.user.findFirst({
            where:{
                id: userID
            },select:{
                xp: true,
                wins: true,
                draw: true,
                loses: true,
                match: true,
                scored: true
            }
        })
    }

}
