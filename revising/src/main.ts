import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import chalk from 'chalk';
import { ValidationPipe } from '@nestjs/common';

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

  app.listen(PORT, () => {
    console.log(
      chalk.blue(`Server is running on PORT ${chalk.redBright(PORT)}`),
    );
  });
}

bootstrap();
