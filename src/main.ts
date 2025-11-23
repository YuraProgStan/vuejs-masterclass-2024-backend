import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ConfigAppModule } from './config.app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const tempApp = await NestFactory.createApplicationContext(ConfigAppModule);
  const configService = tempApp.get(ConfigService);
  await tempApp.close();
  const port = configService.get<number>('PORT') ?? 4000;
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      disableErrorMessages: false,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.enableCors({
    origin: [configService.get<string>('app.frontendBaseUrl') ?? ''],
    credentials: true,
    allowedHeaders: [
      'Accept',
      'Authorization',
      'Content-Type',
      'X-Requested-With',
      'x-api-key',
      'Accept-Language',
    ],
  });
  await app.listen(process.env.PORT ?? 4000);
  console.log(
    `Backend service is running on protocol= 'http' and port=${port}`,
  );
}
bootstrap();
