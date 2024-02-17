import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RequestMethod} from '@nestjs/common';
import * as passport from 'passport';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: ["http://172.18.117.43:3000"], // Add the home page URL to the allowed origins
    methods: ['POST', 'PUT', 'GET', 'PATCH'],
    credentials: true,
    // preflightContinue: false,
    optionsSuccessStatus: 204
});
  app.use(cookieParser());
app.use(passport.initialize());
  await app.listen(3003);
}
bootstrap();
