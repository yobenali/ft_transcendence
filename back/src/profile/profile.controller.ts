import { Controller, Param, Get, Req, Res, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService: ProfileService){}

  @Get("/user/:login")
  async getUserByLogin(@Param("login") login){
    try{
      return await this.profileService.getThisUserByLogin(login)
    }catch(e){
      return 'user not found'
    }
  }
  @Get("info/:id")
  async getPlayersInfo(@Param("id") id,@Res() res){
    await this.profileService.getPlayersInfo(+id).then((data)=>{
      res.status(200).json(data)
    }).catch((e)=>{
      res.status(404).json({code: "User not found"})
    })
  }

  
  @Get("/id/:id")
  @UseGuards(AtGuard)
  async getProfile(@GetUser() user,@Param() param, @Res() res){
      await this.profileService.getUserById(parseInt(param.id), parseInt(user.id), true).then((data)=>{
        res.status(200).json(data) 
      }).catch((e)=>{
        console.log('.==>', e.message)
        if (e.message === 'blocked')
          res.status(403).json({code: 'blocked'})
        else
          res.status(404).json({code :'User not found'})
      })
  }

}
