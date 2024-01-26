import { Get,Controller, UseGuards, Param, Body, Post } from '@nestjs/common';
import { AtGuard } from 'src/auth/guards/at.guard';
import { BlockService } from './block.service';
import { GetUser } from "../../user/user.decorator";
import { ProfileService } from 'src/profile/profile.service';
import { UserController } from 'src/user/user.controller';
import { UserDto } from '../User_dto/user.dto';
@Controller('user')
export class BlockController {
    constructor(private readonly blockService: BlockService,
                private readonly profile: ProfileService){}

    @UseGuards(AtGuard)
    @Get('blocked_list')
    async getBlockedUsers(@GetUser() user) {
        
        const blocked = await this.blockService.blockedUsers(user.id);
        console.log(blocked)
        return blocked
    }
                
    @Post('block')
    @UseGuards(AtGuard)
    async blockUser(@GetUser() me, @Body() body){
        // let id: number = user.id
        try{

            console.log(body.blocked)
            const blocked = await this.profile.getThisUserByLogin(body.blocked)
            return this.blockService.blockUser(blocked.id, me.id)
        }catch(e)
        {
            return'user not found'
        }

    }

    @Post('unblock')
    @UseGuards(AtGuard)
    async unblockUser(@GetUser() me, @Body() body){
        // let id: number = user.id
        console.log(body.unblocked)
        try{
            const blocked = await this.profile.getThisUserByLogin(body.unblocked)
            this.blockService.unblockUser(me.id, blocked.id)
        }catch(e){
            return 'user not found'
        }

    }
}
