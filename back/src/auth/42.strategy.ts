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
      clientID: 'u-s4t2ud-7ade401528d6c1fc43be06d3dfbe9e08dd1862f918600f6aa6b66dbadf63237f',
      clientSecret: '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',
      callbackURL: 'http://192.168.8.114:3003/auth/42/callback',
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