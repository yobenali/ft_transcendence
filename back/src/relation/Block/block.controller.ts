import { Get,Controller, UseGuards, Param } from '@nestjs/common';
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
                
    //TODO shoudld be a post request
    @Get('block/:user')
    @UseGuards(AtGuard)
    async blockUser(@GetUser() me, @Param() user: string){
        // let id: number = user.id
        try{

            console.log(user)
            const blocked = await this.profile.getThisUserByLogin(user['user'])
            this.blockService.blockUser(blocked.id, me.id)
        }catch(e)
        {
            return'user not found'
        }

    }

    @Get('unblock/:user')
    @UseGuards(AtGuard)
    async unblockUser(@GetUser() me, @Param() user: string){
        // let id: number = user.id
        console.log(user)
        try{
            const blocked = await this.profile.getThisUserByLogin(user['user'])
            this.blockService.unblockUser(me.id, blocked.id)
        }catch(e){
            return 'user not found'
        }

    }

    //TODO: check behaviors
}
