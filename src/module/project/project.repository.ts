import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { ProjectEntity } from '../../db/index';
import { BaseRepository } from '../../repository/base-repository';

export class ProjectRepository extends BaseRepository<ProjectEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(ProjectEntity, dataSource);
  }
}
