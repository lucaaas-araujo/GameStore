import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Seta o fuso horario para -03:00 (Brasília) para garantir que as datas sejam tratadas corretamente
  process.env.TZ = '-03:00';

  // Habilita a validação global usando ValidationPipe
  app.useGlobalPipes(new ValidationPipe());

  app.enableCors();

  await app.listen(process.env.PORT ?? 4000);

}
bootstrap();
