// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  console.log(`tasks-service escuchando en http://localhost:${port}`);
}
bootstrap();