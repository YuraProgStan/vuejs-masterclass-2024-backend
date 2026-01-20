import { IsArray, IsString, IsOptional, IsEnum } from 'class-validator';
import { ECarrentStatus } from '../../../constant';

export class ProjectCreateDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  slug: string;

  @IsOptional()
  @IsEnum(ECarrentStatus)
  status?: ECarrentStatus;

  @IsArray()
  @IsString({ each: true })
  collaborators: string[];
}
