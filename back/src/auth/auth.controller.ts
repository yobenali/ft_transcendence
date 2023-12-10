import { Body, Controller, Get, Req, Res, UseGuards, Logger, Query, Response, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Public } from '@prisma/client/runtime/library';
import axios from 'axios';
// import { Request, Response } from 'express';
import { PrismaService } from 'prisma/prisma.service';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService:AuthService){}
  // ... (constructor and other methods)
  @UseGuards(AuthGuard('42'))
  @Get('42')
  fortyTwoAuth() {
    // This route will initiate the 42 authentication process
  }

  @UseGuards(AuthGuard('42'))
  @Get('42/callback')
 async fortyTwoAuthCallback(@Req() req: Request, @Res() res: Response) :Promise<void>{
  // try{
    // console.log("img d si l user:", req['image']);

      // const user = req;
      // const code = req.query.code as string;
      // console.log("-->",code);

      // console.log("--",user);
      
      //   res.cookie('X-Access-Token', user['token'], {httpOnly: true});
      //   res.cookie('X-Refresh-Token', user['rfsh'], {
      //     httpOnly: true,
      //     path: '/auth'
      //   });
      //   this.authService.createUser(user);

      //   res.redirect('http://localhost:3000/game');
      // // const userResponse = await axios.get('https://api.intra.42.fr/v2/me', {
      // //   headers: {
      // //     Authorization: `Bearer ${user.token}`,
      // //   },
      // // });
      // // res.cookie(user.token, );
      // res.cookie('access_token', user['token'], {
      //   httpOnly: true,
      //   domain: 'http://localhost:3000'})
      // res.cookie('refresh_token', user['rfsh'], {
      //   httpOnly: true,
      //   domain: 'http://localhost:3000'
      // })
      // return'aze';
    // }catch(error){
      // console.error('error:', error.response.data);
    // }
  }
    
  // @Get('check')
  // async check(@Query('code') code: string, @Req() rrr, @Res() res: Response){
  //   // console.log(code);
  // //   // https://api.intra.42.fr/oauth/authorize?client_id=your_very_long_client_id&redirect_uri=http%3A%2F%2Flocalhost%3A1919%2Fusers%2Fauth%2Fft%2Fcallback&response_type=code&scope=public&state=a_very_long_random_string_witchmust_be_unguessable'
  // //   try{
  // //   const response = await axios.post('https://api.intra.42.fr/oauth/token', 
  // //   new URLSearchParams({
  // //       grant_type: 'authorization_code',
  // //       client_id: 'u-s4t2ud-f00f2fa949eacd24fe3e7e70ee8e501fdf6432f9824a724115f5c9a51320b392',
  // //       client_secret: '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',
  // //       code,
  // //       redirect_uri: 'http://localhost:3000/auth/42/callback'
  // //     })
  // //   ,{
  // //     headers: {
  // //       'Content-Type' : 'application/x-www-form-urlencoded',
  // //     }
  // //   }
  // //   );
  // //   console.log("token :",response.data.access_token);
  // //   // if (!response.data.access_token) {
  // //   //   throw new Error('Access token not received.');
  // //   // }
  // // }
  // // catch(error){
  // //   console.log("azeazeaz");
  // //   console.log(error.request);
  // // }
  //   // const link = 'http://localhost:3003/auth/42/callback?code='+code; 
  //   // console.log('link howa:', code);
  //   const mm = await axios.get('http://localhost:3003/auth/42/callback', {withCredentials:true, params:{
  //     code,
  //     // 'clien_id': 'u-s4t2ud-f00f2fa949eacd24fe3e7e70ee8e501fdf6432f9824a724115f5c9a51320b392',
  //     // 'client_secret': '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',
  //     // grant_type: 'authorization_code',
  //     // callbackURL: 'http://localhost:3000'
  //   },
  //   //  headers: {
  //     // 'Content-Type' : 'application/x-www-form-urlencoded'
  //   // }
  // }
  //   );
  //   // console.log('=>', mm);
  //   // res.redirect('localhost')
  // }
}
