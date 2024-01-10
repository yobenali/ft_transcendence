import { Controller, Get, UseGuards, Param, Res, ParseIntPipe, Req, ParseArrayPipe, HttpCode } from '@nestjs/common';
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
      console.log(channel.id)
    return {...frs, channelID: channel.id}
    }))
    console.log(friends)
    return friends
  }
 // TODO change it to post
  @Get('invite/:user')
  async sendFriendRequest(@GetUser() me, @Param() param,@Res() res: Response){
     // console.log(param)
     try{
       const recv = await this.profileService.getThisUserByLogin(param.user)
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


  //TODO change to post
  @Get('accept/:user')
  @UseGuards(AtGuard)
  async acceptFriendRequest(@GetUser() me, @Param() param, @Res() res){
    this.profileService.getThisUserByLogin(param.user).then(async(user)=>{
      console.log(user)
      const friendReq = await this.friendService.acceptFriendReq(user, me).then().catch((e)=>{
            // console.log(e)
            res.status(404).json(e.message)
          }).then(()=>res.status(200).json("Success"))
        }).catch((e)=>{
          
          res.status(404).json("not Found")
    })
  }

  @Get('refuse/:friend')
  async refuseFriendReq(@GetUser() me, @Param() param){
    const friend = await this.profileService.getThisUserByLogin(param.friend)
    // console.log('>', friend)
    await this.friendService.refuseReq(me, friend)
   }

  //TODO : POST METHOD or Delete
  @HttpCode(HttpStatusCode.Accepted)
  @Get('remove/:friend')
  @UseGuards(AtGuard)
  async removeFriend(@Param() param, @GetUser() me, @Res() res){
    try{
      const user = await this.profileService.getThisUserByLogin(param.friend)
      // console.log(user)
      await this.friendService.removeFriend(user, me)
      res.json('removed')
    }catch(e){
      console.log('=>',e)
      res.status(404).json('User not found')
    }
  }
}
