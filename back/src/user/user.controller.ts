import { Controller, Get, Req, ExecutionContext } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";
import { UserService } from "./user.service";
import { Request } from "express";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";
import { GetUser } from "./user.decorator";

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService){}

 @Get('me')
 getUserData(@GetUser() req){
   //  const token = req.cookies;
   const r : Request = req;
    console.log(r.headers.cookie);
    
    return '1234';
 }
}