import { Controller, Get, Post, UseGuards, Param, Res, ParseIntPipe, Req, ParseArrayPipe, HttpCode, Body } from '@nestjs/common';
import { AtGuard } from "src/auth/guards/at.guard";
import { ProfileService } from 'src/profile/profile.service';
import { GetUser} from "../../user/user.decorator";
import { Request, Response } from "express";
import { UserService } from 'src/user/user.service';
import { FriendService } from './friend.service';
import { json } from 'stream/consumers';
import { HttpStatusCode } from 'axios';
import { ChatService } from 'src/chat/chat.service';

@Controller('friend')
@UseGuards(AtGuard)
      export class FriendController {
    constructor(private readonly profileService: ProfileService,
                private readonly userService: UserService,
                private readonly chat: ChatService,
                private readonly friendService: FriendService){}

  @Get()
  async getAllFriends(@GetUser() me){
    const friendIds = await this.friendService.getUserFriend(parseInt(me.id))
      // this.friendService.getAllFriendRequests(me.id)}
    let friends
    friends = await Promise.all( friendIds.map(async (value)=>{
      let frs = await this.profileService.getUserById(value.id, me.id, false)
      let channel = await this.chat.getChannelID(me.id, frs.id.toString())
    return {...frs, channelID: channel.id}
    }))
    return friends
  }

  @Post('invite')
  async sendFriendRequest(@GetUser() me, @Body() body,@Res() res: Response){
    console.log(body.invited)
     try{
       const recv = await this.profileService.getThisUserByLogin(body.invited)
         if (me.id == recv.id){
           res.status(403).json({error: "cant send request"})
          }else{
            console.log(recv)
            this.profileService.getUserById(recv.id, me.id, true).then(()=>{
              this.friendService.sendRequest(recv, me)
              res.status(200).json('done')
            }).catch((e)=>{
              if (e.message === "blocked")
                res.status(403).json('User Blocked/ u')    
            })
         }        
    }catch(e){
        if (e.message === "blocked")
          res.status(403).json('User Blocked/ u')
        else
          res.status(404).json('User not found')
      }
  }

  @Get('list')
  @UseGuards(AtGuard)
  async getFriendrequests(@GetUser() user){
    return await this.friendService.getAllFriendRequests(user.id)
  }

  

  @Post('accept')
  @UseGuards(AtGuard)
  async acceptFriendRequest(@GetUser() me, @Body() body, @Res() res){
    console.log(body.accepted)
    try{
      const user = await this.profileService.getThisUserByLogin(body.accepted)
      const req = await this.friendService.acceptFriendReq(user, me)
      res.status(200).json("Success")
    }catch(e){
      res.status(404).json(e.message)
    }
    // this.profileService.getThisUserByLogin(body.accepted).then(async(user)=>{
    //   console.log(user)
    //   const friendReq = await this.friendService.acceptFriendReq(user, me).then().catch((e)=>{
    //         // console.log(e)
    //         res.status(404).json('apaaah',e.message)
    //       }).then(()=>res.status(200).json("Success"))
    //     }).catch((e)=>{
    //       if (e)
    //       res.status(404).json("not Found")
    // })
  }

  @Post('refuse')
  async refuseFriendReq(@GetUser() me, @Body() body){
    try{
      const friend = await this.profileService.getThisUserByLogin(body.refused)
      // console.log('>', friend)
      await this.friendService.refuseReq(me, friend)
    }catch(e){
      return 'user not found'
    }
   }

  @HttpCode(HttpStatusCode.Accepted)
  @Post('remove')
  @UseGuards(AtGuard)
  async removeFriend(@Body() body, @GetUser() me, @Res() res){
    try{
      const user = await this.profileService.getThisUserByLogin(body.removed)
      // console.log(user)
      await this.friendService.removeFriend(user, me)
      res.json('removed')
    }catch(e){
      console.log('=>',e)
      res.status(404).json('User not found')
    }
  }

  @Get('isPendingReq/:id')
  @UseGuards(AtGuard)
  async isPendingFriendReq(@GetUser() me, @Param("id") id){
    return await this.friendService.isFriendReqPending(me.id, +id)
  }

}
