import {
  Entity,
  Column,
  Unique,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import { BaseEntity } from './base-entity';
import { EMode } from '../../../constant/index';
import { RoleEntity } from './role.entity';
import { TokenEntity } from './token.entity';
import { Exclude } from 'class-transformer';

@Entity({ name: 'users' })
@Unique('users_email', ['email'])
export class UserEntity extends BaseEntity {
  @Column({ type: 'varchar', unique: true, nullable: false })
  username: string;

  @Column({ type: 'varchar', nullable: false })
  fullname: string;

  @Column({ type: 'varchar', nullable: true, default: null })
  bio: string;

  @Column({ type: 'varchar', nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: false })
  @Exclude()
  encryptedPassword: string;

  @OneToMany(() => TokenEntity, (token) => token.user, {
    cascade: ['remove'],
    onDelete: 'CASCADE',
  })
  @Exclude()
  token?: TokenEntity[];

  @Column({
    type: 'enum',
    enum: EMode,
    default: EMode.DARK,
  })
  mode: EMode;

  @ManyToMany(() => RoleEntity, (roles) => roles.users, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  @JoinTable({
    name: 'user_role',
    joinColumn: { name: 'userId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'roleId', referencedColumnName: 'id' },
  })
  roles: RoleEntity[];

  @Column({ type: 'varchar', nullable: true, default: null })
  avatarUrl: string;

  @Column({ type: 'boolean', default: false })
  isActive: boolean;
}
