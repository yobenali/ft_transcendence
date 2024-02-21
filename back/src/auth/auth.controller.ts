import { Body, Controller, Get, Req, Res, UseGuards, Logger, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Public } from '@prisma/client/runtime/library';
import axios from 'axios';
import { Request, Response } from 'express';
// import { Request, Response } from 'express';
import { PrismaService } from 'prisma/prisma.service';
import { AuthService } from './auth.service';
import { AtGuard } from './guards/at.guard';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService:AuthService,
    private configServ: ConfigService){}
  
  @UseGuards(AuthGuard('42'))
  @Get('42')
  fortyTwoAuth() {
  }

  @Get('42/callback')
  @UseGuards(AuthGuard('42'))
 async fortyTwoAuthCallback(@Req() req, @Res() res: Response) :Promise<void>{
    // console.log(req.user);
    const user = {
      id: req.user['id'],
      name: req.user['name'],
      login: req.user['login'],
      image: req.user['image'],
      email: req.user['email'],
      rt: req.user['rfsh']
    }
    const checkUserX = await this.authService.checkExistUser(req.user['id']);
    if (checkUserX){
      //log in
      await this.authService.updateUSerRT(user.id, user.rt);
    }else{
      //signup
      //TODO set firstLogin here
      const us = await this.authService.createUser(user);
    }
    res.cookie('Access-Token', req.user['token'], {httpOnly: true});
    res.cookie('Refresh-Token', req.user['rfsh'], {httpOnly: true});
    // if (this.authService.check2FaStatus(user.id))
    // {
    //   res.redirect('https://10.14.2.1:3000/2fa')
    //   console.log('double auth is on')
    // }else
      res.redirect(this.configServ.get<string>("frontURL") +"/home");

  }
    
  @Get('check')
  // @UseGuards(AtGuard)
  checkLoggedStatus(@Req() req:Request){
    
    if (req.cookies['Access-Token'] === undefined){
      // req.res.redirect('http://10.14.2.1:3000/login')
      return {status: 404, msg: 'Not Logged'}
    }
    else{
      // console.log('==>', req.cookies['Access-Token']);
      return {status: 200, msg: 'User Logged'}
    }
  }

}
