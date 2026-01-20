import { IsString } from 'class-validator';

export class UserQueryProfileDto {
  @IsString()
  column: string;

  @IsString()
  value: string;
}
