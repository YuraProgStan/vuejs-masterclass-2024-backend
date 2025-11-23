import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigAppModule } from './config.app.module';
import { ProjectModule } from './module/project/project.module';
import { TaskModule } from './module/task/task.module';

@Module({
  imports: [ConfigAppModule, ProjectModule, TaskModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
