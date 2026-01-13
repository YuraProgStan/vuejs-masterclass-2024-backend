import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleRepository } from '@module/role/role.repository';

@Module({
  imports: [],
  controllers: [],
  providers: [RoleService, RoleRepository],
  exports: [RoleService],
})
export class RoleModule {}