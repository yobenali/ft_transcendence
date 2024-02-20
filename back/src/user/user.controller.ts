import { Controller, Get, Req, Res, Post, UseGuards, HttpCode, HttpStatus, Body, Param, UseInterceptors, UploadedFile } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserService } from "./user.service";
import { Request, Response } from "express";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";
import { GetUser} from "./user.decorator";
import { AuthGuard } from "@nestjs/passport";
import { AtGuard } from "src/auth/guards/at.guard";
import { ProfileService } from "src/profile/profile.service";
import { FileInterceptor } from "@nestjs/platform-express";

@Controller('user')
export class UserController {
   constructor(private readonly userService: UserService,
                private readonly profileService: ProfileService){}
   
 @UseGuards(AtGuard)
 @Get('me')
  getUserData(@GetUser() req:any){
    const d = new Date()
    d.getTime()
    console.log(Date.parse("17:04:54"))
    return req;
  }

  
 @Get('uploads/:img')
 getImage(@Param('img') image, @Res() res){
  return res.sendFile(image, {root: './uploads'})
 }

//  @HttpCode(HttpStatus.OK)
 @UseGuards(AtGuard)
 @Get('logout')
 async logout(@Req() req:Request,@Res() res: Response, @GetUser() user:any){
   this.userService.logout(user.id);
   res.clearCookie("Access-Token")
   res.clearCookie("Refresh-Token")
   res.end();
 }

 @UseGuards(AtGuard)
 @Post('modify_name')
 async modifyPlayerName(@GetUser() user ,@Body() body){
  const username = body.data
  console.log(body.data)
  let ret
  try{
    ret = await this.userService.changeUsername(username, user)
    return ret 
  }catch(e){
    return e.message
  }
}

 @UseGuards(AtGuard)
 @UseInterceptors(FileInterceptor('photo', {dest:"./uploads"}))
 @Post('modify_avatar')
 modifyPlayerAvatar(@GetUser() user ,@UploadedFile() file){
  console.log('=>',file.path)
  return this.userService.changeAvatar(file.path, user)
 }

  @UseGuards(AtGuard)
  @Get('bio')
  async getUsersBio(@GetUser() me){
    return await this.userService.getBio(me.id)
  }

  @UseGuards(AtGuard)
  @Post('bio')
  async setUsersBio(@GetUser() me, @Body() body){
    await this.userService.setBio(me.id, body.bio)
  }

  @UseGuards(AtGuard)
  @Get('isFirstLog')
  async getIsFirstLog(@GetUser() user, @Res() res){
    const state = await this.userService.getIs1stLog(user.id)
    res.json(state)
  }
  @UseGuards(AtGuard)
  @Post('isFirstLog')
  async setIsFirstLog(@GetUser() user, @Req() req){
    const off = await this.userService.setFirstLogOff(user.id)
  }
  

  @UseGuards(AtGuard)
  @Post('delete_user')
  async deleteUser(@GetUser() me){
    const userId = me.id
    await this.userService.deleteUserFromDb(userId)
  }

  @Get('Status/:userID')
  // @UseGuards(AtGuard)
  async getPlayerStatus(@Param("userID") userID){
      return await this.userService.getStatus(+userID)
  }
 //TODO change username
}