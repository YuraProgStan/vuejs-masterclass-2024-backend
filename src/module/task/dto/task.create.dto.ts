import { IsArray, IsString, IsOptional, IsEnum, IsDate } from 'class-validator';
import { ECarrentStatus } from '../../../constant';

export class TaskCreateDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  slug: string;

  @IsOptional()
  @IsEnum(ECarrentStatus)
  status?: ECarrentStatus;

  @IsString()
  projectId: string;

  @IsDate()
  dueDate: Date;

  @IsArray()
  @IsString({ each: true })
  collaborators: string[];
}
