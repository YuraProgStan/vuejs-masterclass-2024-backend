import { IsArray, IsString, IsOptional, IsEnum, IsDate } from 'class-validator';
import { ECarrentStatus } from '../../../constant';

export class TaskUpdateDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsEnum(ECarrentStatus)
  status: ECarrentStatus;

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
