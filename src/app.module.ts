import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigAppModule } from './config.app.module';
import { ProjectModule } from './module/project/project.module';
import { TaskModule } from './module/task/task.module';
import { AuthModule } from './module/auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from '@common/index';
import { JwtStrategy } from '@module/auth/jwt.strategy';
import { UserModule } from '@module/user/user.module';

@Module({
  imports: [ConfigAppModule, ProjectModule, TaskModule, AuthModule, UserModule],
  controllers: [AppController],
  providers: [
    AppService,
    JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
