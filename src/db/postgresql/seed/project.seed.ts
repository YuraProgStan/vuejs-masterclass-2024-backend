import { DataSource } from 'typeorm';
import { ProjectEntity } from '../entity/project.entity';
import { TaskEntity } from '../entity/task.entity';
import { UserEntity } from '../entity/user.entity';
import { RoleEntity } from '../entity/role.entity';
import { fakerEN_US as faker } from '@faker-js/faker';
import { ECarrentStatus, EMode } from '../../../constant';
import { hash } from '../../../util';

const numEntriesPerTable = 10;

export const projectSeed = async (ds: DataSource) => {
  const userRepo = ds.getRepository(UserEntity);
  const roleRepo = ds.getRepository(RoleEntity);
  const projectRepo = ds.getRepository(ProjectEntity);
  const taskRepo = ds.getRepository(TaskEntity);

  let rootUser = await userRepo.findOne({
    where: { email: 'yurastanish@gmail.com' },
    relations: ['roles'],
  });

  if (!rootUser) {
    let adminRole = await roleRepo.findOne({ where: { name: 'ADMIN' } });
    if (!adminRole) {
      adminRole = await roleRepo.save(
        roleRepo.create({ name: 'ADMIN', description: 'admin role' }),
      );
    }
    const encryptedPassword = await hash(
      process.env.PASSWORD_ROOT_ADMIN ?? 'admin',
    );

    rootUser = await userRepo.save(
      userRepo.create({
        username: 'admin',
        fullname: 'Root Administrator',
        email: process.env.MAIL_ROOT_ADMIN,
        encryptedPassword,
        mode: EMode.DARK,
        isActive: true,
        roles: [adminRole],
        bio: 'The main testing account',
        avatarUrl: 'https://i.pravatar.cc/150?u=1', //faker.image.avatar(),
      }),
    );
    console.log('Root user created');
  }

  const createRandomProject = () => {
    const name = faker.lorem.words(3);
    return {
      name,
      description: faker.lorem.paragraph(2),
      slug: name.toLowerCase().replace(/ /g, '-'),
      status: faker.helpers.arrayElement([
        ECarrentStatus.IN_PROGRESS,
        ECarrentStatus.COMPLETED,
      ]),
      userId: rootUser.id,
      collaborators: faker.helpers.arrayElements([rootUser.id]),
    };
  };

  const projects = faker.helpers.multiple(createRandomProject, {
    count: numEntriesPerTable,
  });

  const projectIds: string[] = [];
  for (const p of projects) {
    const exist = await projectRepo.findOne({ where: { slug: p.slug } });
    if (!exist) {
      const project = await projectRepo.save(projectRepo.create(p));
      projectIds.push(project.id);
      console.log('Created project:', p.slug);
    } else {
      projectIds.push(exist.id);
      console.log('Already exists:', p.slug);
    }
  }

  const createRandomTask = () => {
    const name = faker.lorem.words(3);
    return {
      name,
      description: faker.lorem.paragraph(),
      slug: name.toLowerCase().replace(/ /g, '-'),
      status: faker.helpers.arrayElement([
        ECarrentStatus.IN_PROGRESS,
        ECarrentStatus.COMPLETED,
      ]),
      dueDate: faker.date.future(),
      userId: rootUser.id,
      projectId: faker.helpers.arrayElement(projectIds),
      collaborators: faker.helpers.arrayElements([rootUser.id]),
    };
  };

  const tasks = faker.helpers.multiple(createRandomTask, {
    count: numEntriesPerTable,
  });

  for (const t of tasks) {
    const exist = await taskRepo.findOne({ where: { slug: t.slug } });
    if (!exist) {
      await taskRepo.save(taskRepo.create(t));
      console.log('Created task:', t.slug);
    } else {
      console.log('Already exists:', t.slug);
    }
  }
};

// export function createRandomUser() {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(),
//     email: faker.internet.email(),
//     avatar: faker.image.avatar(),
//     password: faker.internet.password(),
//     birthdate: faker.date.birthdate(),
//     registeredAt: faker.date.past(),
//   };
// }

// export const users = faker.helpers.multiple(createRandomUser, {
//   count: 5,
// });
