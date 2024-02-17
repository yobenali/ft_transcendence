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
      clientID: 'u-s4t2ud-4d200b1517048fecc777655aa50ced0d27260dd98dca7141804cd1ff52e6b4e6',
      clientSecret: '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',
      callbackURL: 'http://10.14.57.132:3003/auth/42/callback',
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