import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ConfigAppModule } from './config.app.module';
import { ValidationPipe } from '@nestjs/common';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

async function bootstrap() {
  const tempApp = await NestFactory.createApplicationContext(ConfigAppModule);
  const configService = tempApp.get(ConfigService);
  await tempApp.close();
  const port = configService.get<number>('PORT') ?? 4000;
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      disableErrorMessages: false,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.enableCors({
    origin: [configService.get<string>('app.frontendBaseUrl') ?? ''],
    credentials: true,
    allowedHeaders: [
      'Accept',
      'Authorization',
      'Content-Type',
      'X-Requested-With',
      'Accept-Language',
    ],
  });
  await app.listen(process.env.PORT ?? 4000);
  console.log(
    `Backend service is running on protocol= 'http' and port=${port}`,
  );
}
bootstrap();
