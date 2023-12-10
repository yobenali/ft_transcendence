import { Injectable, Logger } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback, Profile } from "passport-42"
import { Response } from "express";
import { AuthService } from "./auth.service";
@Injectable()
export class FortyTwoStrategy extends PassportStrategy(Strategy, '42')
{
  constructor(private readonly authService: AuthService) {
    super({
      clientID: 'u-s4t2ud-0a662c7acff4642c507f1da19e1bfde5c64ef31107cbab8b0ee47e55a6e9ee17',
      clientSecret: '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',
      callbackURL: 'http://localhost:3003/auth/42/callback',
      passReqToCallback: true
    });
  }
    async validate(req: any, _access_token: string, _refresh_token: string, profile: Profile, cb: VerifyCallback): Promise<any>
    {
      const res: Response = req.res;
      const user = {
        token: _access_token,
        rfsh: _refresh_token,
        name: profile.displayName,
        email: profile.emails[0].value,
        login: profile.username,
        id: profile.id,
        image: profile._json.image.link,
      };

      res.cookie('X-Access-Token', _access_token, {
        httpOnly: true,

        // path:'/'
      });
      res.cookie('X-Refresh-Token', _refresh_token, {
        httpOnly: true,
          // path: '/path'
        });
        res.cookie('isLogged', 'logged');
        const us = await this.authService.createUser(user);
        if (us)
          res.redirect('http://localhost:3000/game');
        // console.log('=> ', profile); 
        cb(null, profile);
        return user; 
    }
}