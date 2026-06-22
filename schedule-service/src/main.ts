import { NestFactory } from '@nestjs/core';
import * as express from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(express.json());
  const port = process.env.PORT || 3002;
  await app.listen(port);
  console.log(`Schedule Service is running on port ${port}`);
}
bootstrap();
