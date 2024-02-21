import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { GameService } from './game.service';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';

@Controller('game')
export class GameController {
    constructor(private game: GameService){}

    @Get('history/:userID')
    async getUserGameHistory(@Param("userID") userId){
        console.log('=> ', userId)
        return await this.game.getGameHistory(+userId)
    }

    @Get('stats/:userID')
    async getStats(@Param('userID') userID){
        return await this.game.getPlayerStats(+userID)
    }

    @Get("leaderboard")
    @UseGuards(AtGuard)
    async getLeaderboard(@GetUser() me){
        return await this.game.getLeaderboard(me.id)
    }
}
//TODO gamehistory 
//TODO gamestats wins loses ... 
