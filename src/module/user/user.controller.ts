import { Body, Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { Public } from '@common/index';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Public()
  @Get()
  async getAll() {
    return await this.userService.getAll();
  }
}
