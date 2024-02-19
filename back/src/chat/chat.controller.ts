import { Controller, Get, UseGuards, Param, Body,Post, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { BanDto, GrpDto, GrpModifDto, JoinDto } from './chat.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('chat')
export class ChatController {
    constructor(
        private chat: ChatService
    ){}
    //should get muted muteTime(minutes) in body 
    

    @UseGuards(AtGuard)
    @Post('addUser')
    async addUserToPrivateGrp(@Body() body){
      // body.room  body.userID
      await this.chat.addUserToGrp(+body.userID, body.room)
    }

    @UseGuards(AtGuard)
    @Post('isMuted')
    async isMuted(@GetUser() me, @Body() body){
      let user = me.id
      return await this.chat.isUserMuted(user, body.room)
    }

    @Post('mute')
    @UseGuards(AtGuard)
    async muteUser(@GetUser() me, @Body() body){
      const data = new BanDto()
      data.baningID = me.id
      data.bannedID = +body.bannedID
      data.grpName = body.grpName
      const w9 = new Date()
      const w8 = new Date()
      w8.setTime(w9.getTime()+ body.banTime * 60 * 1000)
      console.log(w8)
      data.banTime = w8
      return await this.chat.muteUserFromGrp(data)
    }
    
    //JUST TESTING 
    @Post('leave')
    @UseGuards(AtGuard)
    async leave(@Body() body, @GetUser() me){
      const data = new GrpModifDto
      data.joininID = me.id
      data.grpName = body.grpName
      
      console.log(data)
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

    @Post('unban')
    @UseGuards(AtGuard)
    async unbanFromGrp(@GetUser() me, @Body() body){
      const data =  new BanDto()
      data.bannedID = +body.unbanned
      data.grpName = body.grpName
      data.baningID = me.id
      return await this.chat.unbanUserFromGrp(data)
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

    @Post('change_grpname')
    @UseGuards(AtGuard)
    async changeGroupName(@GetUser() me, @Body() body){
      // body.room body.newName
      return await this.chat.changeGrpName(body.room, body.newName)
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
      data.newState = body.newState
      return await this.chat.removePassword(data)
    }

    @Post("changeState")
    @UseGuards(AtGuard)
    async changeState(@Body()body){
      //body.newState body.room body.code?
      let code : string = ''
      if (body.code !== undefined)
        code = body.code
      return await this.chat.changeGrpState(body.room, body.newState, code)
      
    }
    @Post("updateGrpImg/:grp")
    @UseInterceptors(FileInterceptor('photo', {dest:"./uploads"}))
    @UseGuards(AtGuard)
    async updategrpImage(@Body() body,@UploadedFile() file, @Param('grp') grp){
      console.log("=>", file)
      // console.log("=><=><=>"+grp)
       return await this.chat.changeGrpImage(file.path, grp)
    }

    //
    @Get('getGrpUsers/:room')
    async getGrpUsers(@Param("room") room){
      // const data = body.room
      console.log('==>', room)
      
      return await this.chat.getRoomUsers(room)
    }
    
    @Get("getGrpInfo/:room")
    async getGrpInfo(@Param("room") room){

      return this.chat.grpInfo(room)      
    }

    @Post("isBanned")
    async isBanned(@Body() body){
      //body.userID body.grpName
      return await this.chat.isUserBanned(+body.userID, body.grpName)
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