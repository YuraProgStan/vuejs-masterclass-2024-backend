import { CurrentUser, LocalAuthGuard, Public } from '@common/index';
import { UserEntity } from '@db/index';
import { AuthService } from '@module/auth/auth.service';
import { ChangePasswordDto } from '@module/auth/dto/change-password.dto';
import { RegisterUserDto } from '@module/auth/dto/crate-user.dto';
import { IJwtPayload } from '@module/auth/types/jwt-payload.type';
import {
  Body,
  Controller,
  Post,
  UseGuards,
  Get,
  Query,
  Patch,
} from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() dto: RegisterUserDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(@CurrentUser() user: UserEntity) {
    return this.authService.login(user);
  }

  @Public()
  @Post('refresh')
  async refresh(@Body('refreshToken') token: string) {
    return this.authService.rotateRefreshToken(token);
  }

  @Public()
  @Post('request-password-reset')
  async requestPasswordReset(@Body('email') email: string) {
    return this.authService.requestPasswordReset(email);
  }

  @Public()
  @Post('reset-password')
  async resetPassword(
    @Body() dto: { token: string; password: string },
  ): Promise<{ message: string }> {
    return this.authService.resetPassword(dto.token, dto.password);
  }

  // @Post('activate')
  // async activate(@Body('token') token: string) {
  //   return this.authService.activateAccount(token);
  // }
  @Public()
  @Get('activate')
  async activate(@Query('token') token: string) {
    return this.authService.activateAccount(token);
  }

  @Get('me')
  me(@CurrentUser() user: IJwtPayload) {
    return this.authService.getUserById(user.sub);
  }

  @Post('logout')
  async logout(@CurrentUser() user: IJwtPayload) {
    return this.authService.logout(user.sub);
  }

  @Patch('change-password')
  async changePassword(
    @CurrentUser() user: IJwtPayload,
    @Body() dto: ChangePasswordDto,
  ) {
    return this.authService.changePassword(
      user.sub,
      dto.oldPassword,
      dto.newPassword,
    );
  }
}
