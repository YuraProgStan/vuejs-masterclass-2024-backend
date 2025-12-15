import { DataSource } from 'typeorm';
import { RoleEntity } from '../entity/role.entity';

export const roleSeed = async (ds: DataSource) => {
  const roleRepo = ds.getRepository(RoleEntity);

  const roles = [
    { name: 'ADMIN', description: 'admin role' },
    { name: 'USER', description: 'user role' },
  ];

  for (const role of roles) {
    const exists = await roleRepo.findOne({ where: { name: role.name } });
    if (!exists) {
      await roleRepo.save(roleRepo.create(role));
      console.log('Created role:', role.name);
    } else {
      console.log('Already exists:', role.name);
    }
  }
};
