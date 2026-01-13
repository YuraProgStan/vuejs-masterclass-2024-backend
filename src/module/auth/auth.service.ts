import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';

import { TokenEntity, UserEntity } from '@db/index';
import { ETokenEntityType } from '@constant/index';
import { IJwtPayload } from '@module/auth/types/jwt-payload.type';
import { UserService } from '../user/user.service';
import { MailService } from '../mail/mail.service';
import { TokenService } from '@module/token/token.service';
import {
  hash,
  comparePassword,
  generateToken,
  isTokenExpired,
} from '@util/index';
import { TokenCreateDto } from '@module/token/dto/token.create.dto';
import { ConfigService } from '@nestjs/config';
import { compare } from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
    private readonly tokenService: TokenService,
    private readonly mailService: MailService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: {
    email: string;
    password: string;
    username: string;
    fullname: string;
  }): Promise<UserEntity> {
    const exists = await this.userService.getByEmail(dto.email);
    if (exists) throw new BadRequestException('User already exists');

    const user: UserEntity = await this.userService.create({
      ...dto,
      encryptedPassword: await hash(dto.password),
    });

    const allUsers = await this.userService.getAll();
    if (allUsers.length === 1) {
      await this.userService.assignRoles(user.id, ['ADMIN', 'USER']);
    } else {
      await this.userService.assignRoles(user.id, ['USER']);
    }

    const activationToken: TokenEntity = await this.createActivationToken(
      user.id,
    );

    await this.mailService.sendActivationMail(
      user.email,
      activationToken.token,
    );
    return user;
  }

  async createActivationToken(userId: string): Promise<TokenEntity> {
    const tokenDto: TokenCreateDto = {
      userId,
      type: ETokenEntityType.ACTIVATION,
      token: generateToken(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24h
    };

    return await this.tokenService.save(tokenDto);
  }

  async activateAccount(token: string): Promise<void> {
    const t = await this.tokenService.getByTokenAndType(
      token,
      ETokenEntityType.ACTIVATION,
    );
    if (!t || isTokenExpired(t.expiresAt))
      throw new BadRequestException('Activation token expired');

    await this.userService.activateUser(t.userId);
    await this.tokenService.delete(t.id as string);
  }

  async validateUser(
    email: string,
    password: string,
  ): Promise<UserEntity | null> {
    const user: UserEntity | null =
      await this.userService.getByEmailWithRoles(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const match = await comparePassword(password, user.encryptedPassword);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  async login(user: UserEntity) {
    const accessTokenExpiresIn: string =
      this.configService.get<string>('app.accessTokenExpiresIn') ?? '15m';

    const payload: IJwtPayload = {
      sub: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.name),
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: String(accessTokenExpiresIn),
    } as JwtSignOptions);

    const refreshToken = await this.generateRefreshToken(user.id);

    return { accessToken, refreshToken };
  }

  async logout(userId: string): Promise<{ message: string }> {
    await this.tokenService.delete(userId);

    return { message: 'Logged out successfully' };
  }

  async generateRefreshToken(userId: string): Promise<string> {
    await this.tokenService.deleteByUserIdAndType(
      userId,
      ETokenEntityType.REFRESH,
    );
    const tokenDto: TokenCreateDto = {
      userId,
      type: ETokenEntityType.REFRESH,
      token: generateToken(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30), // 30 days
    };

    const saved = await this.tokenService.save(tokenDto);
    return saved.token;
  }

  async rotateRefreshToken(token: string): Promise<string> {
    const t = await this.tokenService.getByTokenAndType(
      token,
      ETokenEntityType.REFRESH,
    );
    if (!t || isTokenExpired(t.expiresAt))
      throw new UnauthorizedException('Refresh expired');

    await this.tokenService.delete(t.id as string);
    return this.generateRefreshToken(t.userId);
  }

  async createResetPasswordToken(email: string): Promise<TokenEntity | null> {
    const user = await this.userService.getByEmail(email);
    if (!user) return null;

    const tokenDto: TokenCreateDto = {
      userId: user.id,
      type: ETokenEntityType.RESET_PASSWORD,
      token: generateToken(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 min
    };

    return await this.tokenService.save(tokenDto);
  }

  async changePassword(
    userId: string,
    oldPassword: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    const user = await this.userService.getByIdForAuth(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const isPasswordValid = await compare(oldPassword, user.encryptedPassword);

    if (!isPasswordValid) {
      throw new BadRequestException('Old password is incorrect');
    }

    const isSamePassword = await compare(newPassword, user.encryptedPassword);

    if (isSamePassword) {
      throw new BadRequestException(
        'New password must be different from old password',
      );
    }

    user.encryptedPassword = await hash(newPassword, 10);
    await this.userService.create(user);

    await this.tokenService.delete(userId);

    return { message: 'Password changed successfully' };
  }

  async resetPassword(
    token: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    const t = await this.tokenService.getByTokenAndType(
      token,
      ETokenEntityType.RESET_PASSWORD,
    );
    if (!t || isTokenExpired(t.expiresAt))
      throw new BadRequestException('Token expired');

    await this.userService.updatePassword(t.userId, await hash(newPassword));
    await this.tokenService.delete(t.id as string);
    return { message: 'Password has been reset successfully' };
  }

  async requestPasswordReset(email: string) {
    const tokenEntity = await this.createResetPasswordToken(email);

    if (!tokenEntity) {
      throw new UnauthorizedException('User not found');
    }

    await this.mailService.sendPasswordResetMail(email, tokenEntity.token);

    return { message: 'Reset email sent' };
  }

  async getUserById(id: string): Promise<UserEntity | null> {
    return this.userService.getOne({ id });
  }
}
