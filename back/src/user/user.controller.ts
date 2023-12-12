import { Controller, Get, Req, ExecutionContext, UseGuards } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserService } from "./user.service";
import { Request } from "express";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";
import { GetUser} from "./user.decorator";
import { AuthGuard } from "@nestjs/passport";
import { AtGuard } from "src/auth/guards/at.guard";

@Controller('user')
export class UserController {
   constructor(private readonly userService: UserService){}
   
   //  getToken(request:Request){
      //       const cookies = req
      //  }
 @Get('me')
 @UseGuards(AtGuard)
 @ApiRes
  getUserData(@GetUser() req:any){
   //  const token = req.cookies;
   // const user = req;
    
    return req;
 }
}