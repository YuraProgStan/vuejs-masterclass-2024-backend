import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { TaskEntity } from '../../db/index';
import { BaseRepository } from '../../repository/base-repository';

export class TaskRepository extends BaseRepository<TaskEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(TaskEntity, dataSource);
  }
}
