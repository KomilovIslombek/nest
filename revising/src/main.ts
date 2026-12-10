import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import chalk from 'chalk';

async function bootstrap() {
  const PORT = process.env.PORT ?? 5000;
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.listen(PORT, () => {
    console.log(
      chalk.blue(`Server is running on PORT ${chalk.redBright(PORT)}`),
    );
  });
}

bootstrap();
