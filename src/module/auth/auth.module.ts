import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

import { UserModule } from '@module/user/user.module';
import { TokenModule } from '@module/token/token.module';
import { MailModule } from '@module/mail/mail.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as ms from 'ms';
import { LocalStrategy } from '@module/auth/local.strategy';

@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const expiresInStr = (configService.get<string>(
          'app.accessTokenExpiresIn',
        ) ?? '15m') as ms.StringValue;
        const expiresInSeconds = Math.floor(ms(expiresInStr) / 1000);

        return {
          secret: configService.get<string>('app.jwtSecret')!,
          signOptions: {
            expiresIn: expiresInSeconds,
          },
        };
      },
      inject: [ConfigService],
    }),
    TokenModule,
    MailModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy],
})
export class AuthModule {}
