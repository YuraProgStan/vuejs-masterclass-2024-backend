import { Injectable, NotFoundException } from '@nestjs/common';
import { TokenRepository } from './token.repository';
import { TokenEntity } from '@db/index';
import { ETokenEntityType } from '@constant/index';
import { TokenCreateDto } from '@module/token/dto/token.create.dto';

@Injectable()
export class TokenService {
  constructor(private tokenRepository: TokenRepository) {}
  async getAll(): Promise<TokenEntity[]> {
    try {
      return await this.tokenRepository.getAll();
    } catch (error) {
      console.error('Failed to fetch token', error);
      throw error;
    }
  }

  async save(dto: TokenCreateDto): Promise<TokenEntity> {
    return this.tokenRepository.save(dto);
  }

  async getByTokenAndType(
    token: string,
    type: ETokenEntityType,
  ): Promise<TokenEntity> {
    const entity = await this.tokenRepository.getOne({
      where: { token, type },
    });

    if (!entity) {
      throw new NotFoundException(`Token of type ${type} not found`);
    }

    return entity;
  }

  async deleteByUserIdAndType(userId: string, type: ETokenEntityType) {
    const entity = await this.tokenRepository.getOne({
      where: { userId, type },
    });
    if (entity) {
      await this.delete(entity.id as string);
    }
  }

  async delete(id: string): Promise<number> {
    return await this.tokenRepository.delete(id);
  }
}
