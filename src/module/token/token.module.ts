import { Module } from '@nestjs/common';
import { TokenService } from './token.service';
import { TokenRepository } from '@module/token/token.repository';

@Module({
  imports: [],
  controllers: [],
  providers: [TokenService, TokenRepository],
  exports: [TokenService],
})
export class TokenModule {}
