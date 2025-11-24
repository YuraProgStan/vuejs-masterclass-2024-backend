import { Entity, Column, Unique, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base-entity';
import { ECarrentStatus } from '../../../constant';
import { ProjectEntity } from './project.entity';

@Entity({ name: 'tasks' })
@Unique('task_slug', ['slug'])
export class TaskEntity extends BaseEntity {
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

  @Column({ type: 'date', default: null })
  dueDate: Date;

  @Column({ type: 'bigint' })
  projectId: string;

  @ManyToOne(() => ProjectEntity, { nullable: false })
  @JoinColumn({ name: 'projectId' })
  projects?: ProjectEntity;

  @Column('varchar', { array: true, default: () => 'ARRAY[]::varchar[]' })
  collaborators: string[];
}
