import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { useMongo } from './config.js';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // permite que el frontend React (otro puerto) consuma la API
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      // Devuelve los mensajes de validación reales (ej: "El precio no puede ser negativo")
      exceptionFactory: (errors) =>
        new BadRequestException(
          errors.flatMap((e) => Object.values(e.constraints ?? {})).join(', '),
        ),
    }),
  );
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  Logger.log(
    `GraphQL en http://localhost:${port}/graphql (persistencia: ${useMongo ? 'MongoDB' : 'memoria'})`,
    'Bootstrap',
  );
}
await bootstrap();
