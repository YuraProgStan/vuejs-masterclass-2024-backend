import { IsEnum, IsString, IsDate, IsNotEmpty } from 'class-validator';
import { ETokenEntityType } from '@constant/index';

export class TokenCreateDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsEnum(ETokenEntityType)
  type: ETokenEntityType;

  @IsString()
  @IsNotEmpty()
  token: string;

  @IsDate()
  expiresAt: Date;
}
