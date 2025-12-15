import { ETokenEntityType } from '../../../constant/index';
import { UserEntity } from './user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  JoinColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from 'typeorm';

@Entity({ name: 'tokens' })
@Unique(['userId', 'type'])
export class TokenEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id?: string;

  @ManyToOne(() => UserEntity, (user) => user.token, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user?: UserEntity;

  @Column({ name: 'userId' })
  userId: string;

  @Column({ type: 'enum', enum: ETokenEntityType })
  type: ETokenEntityType;

  @Column({ type: 'varchar', length: '255' })
  token: string;

  @Column()
  expiresAt: Date;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt?: Date;
}
