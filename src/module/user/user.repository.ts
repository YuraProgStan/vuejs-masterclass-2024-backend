import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { UserEntity } from '@db/index';
import { BaseRepository } from '../../repository/base-repository';

export class UserRepository extends BaseRepository<UserEntity> {
  constructor(@InjectDataSource() dataSource: DataSource) {
    super(UserEntity, dataSource);
  }

  getByIdForAuth(userId: string) {
    return this.repo
      .createQueryBuilder('user')
      .addSelect('user.encryptedPassword')
      .where('user.id = :id', { id: userId })
      .getOne();
  }
}
