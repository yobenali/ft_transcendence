import { Controller, Get, UseGuards, Param, Body,Post } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { BanDto, GrpDto, GrpModifDto, JoinDto } from './chat.dto';

@Controller('chat')
export class ChatController {
    constructor(
        private chat: ChatService
    ){}
    
    //JUST TESTING 
    @Post('leave')
    @UseGuards(AtGuard)
    async leave(@Body() body, @GetUser() me){
      const data = new GrpModifDto()
      data.joininID = me.id
      data.grpName = body.grpName
      console.log("====================================>", data)
      await this.chat.quitChannel(data)
    }

    @Post("kick")
    @UseGuards(AtGuard)
    async kickUser(@Body() body, @GetUser() me){
// check if kickin user is owner or admin
// admins can t ban admins
// owner can kick admins
// owner can t banned
      const data = new BanDto()
      data.baningID = me.id
      data.bannedID =  parseInt(body.bannedID)
      data.grpName = body.grpName
      console.log(data)
      return await this.chat.kickUser(data)
}
    @Post("ban")
    @UseGuards(AtGuard)
    async banFromGrp(@Body() body, @GetUser() me){
      const data = new BanDto
      data.baningID = me.id
      data.bannedID = +body.bannedID
      data.grpName = body.grpName
      return await this.chat.banUserFromGrp(data)
    }

    @Post("admins/add")
    @UseGuards(AtGuard)
    async addAdmin(@Body() body, @GetUser() me){
      const data = new GrpModifDto();
      data.grpName = body.grpName
      data.ownerID = me.id
      data.joininID = parseInt(body.joininID)
      
      console.log(data)
      return await this.chat.addUserAsAdmin(data)
    }
    
    

    @Post("create_group")
    @UseGuards(AtGuard)
    async createGrp(@Body() body, @GetUser() me){
      const grpInfo = {...body, ownerID: me.id}
      return await this.chat.createGroup(grpInfo)
    }

    @Post("join_channel")
    @UseGuards(AtGuard)
    async joinGrp(@GetUser() me, @Body() body){
      const join = {
        ...body,
        joininID: me.id
      }
      // console.log('=>',join," ", body)
      return await this.chat.joinGrp(join)
    }
    
    @Get("groups")
    @UseGuards(AtGuard)
    async getGroups(@GetUser() me){
      const grps = await this.chat.getUserGrps(me.id)
      return grps
    }

    @Post('change_password')
    @UseGuards(AtGuard)
    async changePassword(@GetUser() me, @Body() body){
      const data = {...body, ownerID: me.id}
      return await this.chat.changePassword(data)
    }

    @Post('remove_password')
    @UseGuards(AtGuard)
    async removePassword(@GetUser() me, @Body() body){
      const data = new GrpModifDto();
      data.grpName = body.groupName
      data.ownerID = me.id
      return await this.chat.removePassword(data)
    }

    @Get(":room")
    async getChatMsg(@Param('room') room){
      // console.log(room)
      return await this.chat.fetchRoomMsg(room)
    }
  }


/*
TODO: 
  -> create group .
  -> get all groups . 
  -> join grp by groupName w/o code
  -> get users in a group
  -> kick player of a group
  -> delete grp
*/