import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import chalk from 'chalk';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const PORT = process.env.PORT ?? 5000;
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Revising API')
    .setDescription('NestJS + Prisma + PostgreSQL revision project')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory, {
    swaggerOptions: { persistAuthorization: true },
  });

  app.listen(PORT, () => {
    console.log(
      chalk.blue(`Server is running on PORT ${chalk.redBright(PORT)}`),
    );
  });
}

bootstrap();
