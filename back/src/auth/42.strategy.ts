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
      clientID: 'u-s4t2ud-bfa786c70d7f57bc11b6a08796f642f7945446e855119ee7737b7a1b87a65690',
      clientSecret: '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',
      callbackURL: 'http://10.14.2.1:3003/auth/42/callback',
      passReqToCallback: true
    });
  }
    async validate(req: any, _access_token: string, _refresh_token: string, profile: Profile, cb: VerifyCallback): Promise<any>
    {
      const res: Response = req.res;
      const [at, rt] = await Promise.all([
        //TODO ENV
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

        // // console.log('=> ', profile); 
        cb(null, user);
        return user; 
    }
}