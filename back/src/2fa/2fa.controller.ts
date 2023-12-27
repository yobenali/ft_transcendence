import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AtGuard } from 'src/auth/guards/at.guard';
import { GetUser } from 'src/user/user.decorator';
import { dfaService } from './2fa.service';
import { Response } from 'express'
import { UserService } from 'src/user/user.service';

@Controller('2fa')
export class dfaController {
    constructor(private readonly dfa: dfaService,
                private readonly user: UserService){}

  @Post('status')
  @UseGuards(AtGuard)
  update2fa(@Req() req, @Body() body){
    console.log(body.is2FA)
    this.dfa.update2FA(body.is2FA, req.user['id'])
  }

//use this to trigger 2fa
  @Get('generate')
  @UseGuards(AtGuard)
  generate(@Req() req, @Res() res:Response){
    const { secret,
      path
    } = this.dfa.generateSecret(req.user)
    //set 2fa_secret to user
    this.user.set2FACode(secret, req.user)
    return this.dfa.generateQr(res, path)
  }

  @Post('validate')
  @UseGuards(AtGuard)
  validate2FA(@Body() bod, @Req() req){
    // console.log(bod)
    // console.log(req.user)
    const o = this.dfa.validate(bod.code, req.user['code2fa'])
    // console.log(o)
    return o
  }
  

  @Post('status')
  @UseGuards(AtGuard)
  async update2FaStatus(@GetUser() user,@Req() req,@Body() body){
        await this.dfa.update2FA(body.is2FA, user.id)
        //post {is2FA: boolean}
  }
}
