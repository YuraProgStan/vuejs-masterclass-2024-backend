import { Injectable, NotFoundException } from '@nestjs/common';
import { In } from 'typeorm';
import { RoleEntity } from '@db/index';
import { RoleRepository } from '@module/role/role.repository';

@Injectable()
export class RoleService {
  constructor(private readonly roleRepository: RoleRepository) {}

  async getByNames(names: string[]): Promise<RoleEntity[]> {
    const roles = await this.roleRepository.getAll({
      where: { name: In(names) },
    });

    if (!roles.length) {
      throw new NotFoundException(`Roles not found: ${names.join(', ')}`);
    }

    return roles;
  }
}
