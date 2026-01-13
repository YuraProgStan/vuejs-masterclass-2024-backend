import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { TokenEntity } from '@db/index';
import { BaseRepository } from '../../repository/base-repository';

export class TokenRepository extends BaseRepository<TokenEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(TokenEntity, dataSource);
  }
}
