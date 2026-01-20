import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { UserEntity } from '@db/index';
import { FindOptionsWhere, In } from 'typeorm';
import { RoleService } from '@module/role/role.service';

@Injectable()
export class UserService {
  constructor(
    private userRepository: UserRepository,
    private roleService: RoleService,
  ) { }

  async getAll(): Promise<UserEntity[]> {
    try {
      return await this.userRepository.getAll();
    } catch (error) {
      console.error('Failed to fetch users', error);
      throw error;
    }
  }

  async getByUserIds(userIds: string[]): Promise<UserEntity[]> {
    return await this.userRepository.getAll({
      where: { id: In(userIds) },
    });
  }

  async getOne(options: Partial<UserEntity>): Promise<UserEntity | null> {
    const data = await this.userRepository.getOne({ where: options });
    console.log('data = ', data);
    return data;
  }

  async getByEmail(email: string): Promise<UserEntity | null> {
    return this.getOne({ email });
  }

  async getById(id: string): Promise<UserEntity | null> {
    return this.getOne({ id });
  }

  async getByIdForAuth(userId: string): Promise<UserEntity | null> {
    return this.userRepository.getByIdForAuth(userId);
  }

  async getByEmailWithRoles(email: string): Promise<UserEntity | null> {
    return this.userRepository.getOne({
      where: { email },
      relations: [{ name: 'roles', select: ['id', 'name'] }],
    });
  }

  async create(data: Partial<UserEntity>): Promise<UserEntity> {
    return this.userRepository.save(data);
  }

  async update(
    criteria: FindOptionsWhere<UserEntity>,
    data: Partial<UserEntity>,
  ): Promise<boolean> {
    return this.userRepository.update(criteria, data);
  }

  async activateUser(userId: string): Promise<boolean> {
    const updated = await this.update({ id: userId }, { isActive: true });
    if (!updated) throw new NotFoundException('User not found');
    return true;
  }

  async updatePassword(userId: string, newPassword: string): Promise<void> {
    await this.userRepository.update(
      { id: userId },
      { encryptedPassword: newPassword },
    );
  }

  async assignRoles(userId: string, roleNames: string[]): Promise<UserEntity> {
    const user = await this.userRepository.getOne({
      where: { id: userId },
      relations: [{ name: 'roles', select: ['id', 'name'] }],
    });
    if (!user) throw new NotFoundException(`User ${userId} not found`);

    const roles = await this.roleService.getByNames(roleNames);

    const existingRoleNames = new Set(user.roles.map((r) => r.name));
    roles.forEach((role) => {
      if (!existingRoleNames.has(role.name)) {
        user.roles.push(role);
      }
    });

    return this.userRepository.save(user);
  }
}
