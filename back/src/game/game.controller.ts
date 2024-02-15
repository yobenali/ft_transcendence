import { Controller, Get, Param } from '@nestjs/common';
import { GameService } from './game.service';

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
}
//TODO gamehistory 
//TODO gamestats wins loses ... 
