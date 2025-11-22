import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigAppModule } from './config.app.module';
import { ProjectModule } from './module/project/project.module';

@Module({
  imports: [ConfigAppModule, ProjectModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
