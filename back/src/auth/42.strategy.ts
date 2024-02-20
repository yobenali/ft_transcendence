import { Injectable, Logger } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback, Profile } from "passport-42"
import { Response } from "express";
import { AuthService } from "./auth.service";
import { JwtService } from "@nestjs/jwt";
import * as argon from 'argon2';
import { ConfigService } from "@nestjs/config";
@Injectable()
export class FortyTwoStrategy extends PassportStrategy(Strategy, '42')
{
  constructor(private readonly authService: AuthService,
              private readonly jwt: JwtService,
              private readonly configService: ConfigService) {
    super({
      clientID: configService.get<string>("clientID"),
      clientSecret: configService.get<string>("clientSecret"),
      callbackURL: configService.get<string>("callbackURL"),
      passReqToCallback: true
    });
  }
    async validate(req: any, _access_token: string, _refresh_token: string, profile: Profile, cb: VerifyCallback): Promise<any>
    {
      const res: Response = req.res;
      const [at, rt] = await Promise.all([
        //TODO ENV
        await this.jwt.signAsync(profile.id, {
          secret: this.configService.get<string>('jwtPWD'),
        }),
          await this.jwt.signAsync(profile.id, {
            secret: this.configService.get<string>('jwtPWD')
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