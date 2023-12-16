import { Controller, Get, Req, Res,ExecutionContext, UseGuards, HttpCode, HttpStatus } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserService } from "./user.service";
import { Request, Response } from "express";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";
import { GetUser} from "./user.decorator";
import { AuthGuard } from "@nestjs/passport";
import { AtGuard } from "src/auth/guards/at.guard";

@Controller('user')
export class UserController {
   constructor(private prisma: PrismaService,
      private readonly userService: UserService){}
   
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
}