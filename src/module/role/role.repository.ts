import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { RoleEntity } from '@db/index';
import { BaseRepository } from '../../repository/base-repository';

export class RoleRepository extends BaseRepository<RoleEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(RoleEntity, dataSource);
  }
}
