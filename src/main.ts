import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ConfigurationType } from './config/configuration';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const env = app.get<ConfigService<ConfigurationType>>(ConfigService);
  app.useLogger(app.get(Logger));

  const PORT: number = env.get<number>('port', { infer: true }) as number;
  await app.listen(PORT);
}
void bootstrap();
