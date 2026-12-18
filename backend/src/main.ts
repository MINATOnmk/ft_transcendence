import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception/http-exception.filter.js';
import { NestExpressApplication } from "@nestjs/platform-express";
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.use(cookieParser());   // must be before app.listen
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips any properties not in the DTO
      forbidNonWhitelisted: true, // Throws an error if unknown properties are present
      transform: true, // Automatically transform payloads to DTO instances
    }),
  );

  app.useStaticAssets("public/assets", { prefix: "/public/assets" });
  
  app.useGlobalFilters(new HttpExceptionFilter());

  // this for our app to trust the headers that come from nginx
  app.set('trust proxy', 1);

  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();   

  // function cookieParser(): any {
  //   throw new Error('Function not implemented.');
  // }


