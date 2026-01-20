import { IsArray, IsString, IsEnum } from 'class-validator';
import { ECarrentStatus } from '../../../constant';

export class ProjectUpdateDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  slug: string;

  @IsEnum(ECarrentStatus)
  status: ECarrentStatus;

  @IsArray()
  @IsString({ each: true })
  collaborators: string[];
}
