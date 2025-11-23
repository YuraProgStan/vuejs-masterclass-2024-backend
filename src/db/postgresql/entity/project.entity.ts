import { Entity, Column, Unique } from 'typeorm';
import { BaseEntity } from './base-entity';
import { ECarrentStatus } from '../../../constant';

@Entity({ name: 'project' })
@Unique('project_slug', ['slug'])
export class ProjectEntity extends BaseEntity {
  @Column({ type: 'varchar', nullable: false })
  name: string;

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
}
