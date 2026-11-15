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

  app.useStaticAssets("public", { prefix: "/public/" });
  
  app.useGlobalFilters(new HttpExceptionFilter());

  // enable cors
  app.enableCors({
    origin: 'http://localhost:5173', // Allow your frontend origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();   

  // function cookieParser(): any {
  //   throw new Error('Function not implemented.');
  // }


