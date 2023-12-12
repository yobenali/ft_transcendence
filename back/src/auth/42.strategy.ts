import { Injectable, Logger } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback, Profile } from "passport-42"
import { Response } from "express";
import { AuthService } from "./auth.service";
import { JwtService } from "@nestjs/jwt";
import * as argon from 'argon2';
@Injectable()
export class FortyTwoStrategy extends PassportStrategy(Strategy, '42')
{
  constructor(private readonly authService: AuthService,
              private readonly jwt: JwtService) {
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
      const [at, rt] = await Promise.all([
        await this.jwt.signAsync(profile.id, {
          secret: 'lmodpas',
        }),
          await this.jwt.signAsync(profile.id, {
            secret: 'lmodpas'
          })
      ]);
      const hashed = await argon.hash(rt);
      const user = {
        token: at,
        rfsh: hashed,
        name: profile.displayName,
        email: profile.emails[0].value,
        login: profile.username,
        id: profile.id,
        image: profile._json.image.link,
      };
        const us = await this.authService.createUser(user);
        if (us)
          res.redirect('http://localhost:3000/game');
        // console.log('=> ', profile); 
        cb(null, profile);
        return user; 
    }
}