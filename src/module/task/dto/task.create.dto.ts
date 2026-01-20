import { IsArray, IsString, IsOptional, IsEnum, IsDate } from 'class-validator';
import { ECarrentStatus } from '../../../constant';

export class TaskCreateDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsEnum(ECarrentStatus)
  status?: ECarrentStatus;

  @IsString()
  projectId: string;

  @IsOptional()
  @IsDate()
  dueDate?: Date;

  @IsString()
  userId: string;

  @IsArray()
  @IsString({ each: true })
  collaborators: string[];
}
