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
      clientID: 'u-s4t2ud-8d04fc215b787608830fac45fcc1e3a5e0de84d9470d99c83265e196f8269dbb',
      clientSecret: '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',
      callbackURL: 'http://172.18.117.43:3003/auth/42/callback',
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