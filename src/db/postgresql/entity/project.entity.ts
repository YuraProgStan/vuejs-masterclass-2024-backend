import {
  Entity,
  Column,
  Unique,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from './base-entity';
import { TaskEntity } from './task.entity';
import { ECarrentStatus } from '../../../constant';
import { UserEntity } from './user.entity';

@Entity({ name: 'projects' })
@Unique('project_slug', ['slug'])
export class ProjectEntity extends BaseEntity {
  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: false })
  description: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  slug: string;

  @Column({
    type: 'enum',
    enum: ECarrentStatus,
    default: ECarrentStatus.IN_PROGRESS,
  })
  status: ECarrentStatus;

  @Column('varchar', { array: true, default: () => 'ARRAY[]::varchar[]' })
  collaborators: string[];

  @OneToMany(() => TaskEntity, (task) => task.projects)
  tasks?: TaskEntity[];

  @Column({ type: 'bigint' })
  userId: string;

  @ManyToOne(() => UserEntity, { nullable: false })
  @JoinColumn({ name: 'userId' })
  users?: UserEntity;
}
