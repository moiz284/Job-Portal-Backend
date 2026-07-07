import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
export async function buildApp() {
  const app = await NestFactory.create(AppModule);

  // CORS
  // Global pipes
  // Global filters
  // Swagger
  // etc.

  return app;
}