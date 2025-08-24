import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import * as colors from 'colors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule.forRootAsync());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(process.env.PORT);
  Logger.log(
    `${colors.bgBlue.white.bold(`OneUp App`)} ${colors.green.bold('▶ is running on')} ${colors.bgBlack.yellow.bold(` localhost:${process.env.PORT} `)}`,
    'Bootstrap',
  );
}
bootstrap();
