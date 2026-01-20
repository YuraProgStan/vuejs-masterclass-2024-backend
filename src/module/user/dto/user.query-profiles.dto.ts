import { Transform } from 'class-transformer';
import { IsArray, IsString, ArrayNotEmpty } from 'class-validator';

export class UserQueryProfilesDto {
  @Transform(({ value }) => {
    // Якщо прийшло ?userIds=1 (рядок), загортаємо в масив [ '1' ]
    if (typeof value === 'string') return [value];
    return value;
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  userIds: string[];
}
