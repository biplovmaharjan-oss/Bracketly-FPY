import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  // credentials: true lets the website send the login cookie.
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000', credentials: true });
  // Checks incoming data against its DTO. whitelist removes fields the DTO doesn't list;
  // transform passes on the cleaned-up values (such as the lowercase email).
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  console.log(`Bracketly API listening on http://localhost:${port}/api`);
}

bootstrap();
