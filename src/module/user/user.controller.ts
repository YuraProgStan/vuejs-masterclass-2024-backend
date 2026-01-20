import { Controller, Get, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { Public } from '@common/index';
import { UserQueryProfileDto } from './dto/user.query-profile.dto';
import { UserQueryProfilesDto } from './dto/user.query-profiles.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Public()
  @Get()
  async getAll() {
    return await this.userService.getAll();
  }

  @Get('profile')
  async getProfile(@Query() dto: UserQueryProfileDto) {
    return await this.userService.getOne({ [dto.column]: dto.value });
  }

  @Get('profiles')
  async getProfiles(@Query() dto: UserQueryProfilesDto) {
    console.log('dto = ', dto);
    const data = await this.userService.getByUserIds(dto.userIds);
    console.log('data = ', data);
    return data;
  }
}
