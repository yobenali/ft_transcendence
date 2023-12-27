import { Controller, Get, Req, Res, Post, UseGuards, HttpCode, HttpStatus, Body, Param } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserService } from "./user.service";
import { Request, Response } from "express";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";
import { GetUser} from "./user.decorator";
import { AuthGuard } from "@nestjs/passport";
import { AtGuard } from "src/auth/guards/at.guard";
import { ProfileService } from "src/profile/profile.service";

@Controller('user')
export class UserController {
   constructor(private readonly userService: UserService,
                private readonly profileService: ProfileService){}
   
 @UseGuards(AtGuard)
 @Get('me')
  getUserData(@GetUser() req:any){
    return req;
   }
 @HttpCode(HttpStatus.OK)
 @UseGuards(AtGuard)
 @Get('logout')
 logout(@Req() req:Request,@Res() res: Response, @GetUser() user:any){
   res.clearCookie("Access-Token")
   res.clearCookie("Refresh-Token")
   this.userService.logout(user.id);
   res.end();
 }
 //TODO modify it to post (body constains new name)
 @UseGuards(AtGuard)
 @Get('modify_name/:newName')
 modifyPlayerName(@GetUser() user ,@Param() param){
  const username = param.newName
  console.log(username)
  return this.userService.changeUsername(username, user)
 }

//TODO: test this one
 @UseGuards(AtGuard)
 @Get('modify_avatar/:newAvatar')
 modifyPlayerAvatar(@GetUser() user ,@Param() param){
  const username = param.newAvatar
  console.log(username)
  return this.userService.changeUsername(username, user)
 }




 //TODO change avatar 
 //TODO change username
}