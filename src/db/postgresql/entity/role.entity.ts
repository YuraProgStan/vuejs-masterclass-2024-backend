import { Entity, Column, ManyToMany } from 'typeorm';
import { UserEntity } from './user.entity';
import { BaseEntity } from './base-entity';

@Entity({ name: 'roles' })
export class RoleEntity extends BaseEntity {
  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ManyToMany(() => UserEntity, (users) => users.roles)
  users: UserEntity[];
}
