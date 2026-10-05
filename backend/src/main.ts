import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
<<<<<<< HEAD
=======
import { HttpExceptionFilter } from './http-exception/http-exception.filter.js';
>>>>>>> main

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips any properties not in the DTO
      forbidNonWhitelisted: true, // Throws an error if unknown properties are present
      transform: true, // Automatically transform payloads to DTO instances
    }),
  );

<<<<<<< HEAD
=======
  app.useGlobalFilters(new HttpExceptionFilter());

>>>>>>> main
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap(); 
