import { DataSource } from 'typeorm';
import { ProjectEntity } from '../entity/project.entity';
import { TaskEntity } from '../entity/task.entity';
import { fakerEN_US as faker } from '@faker-js/faker';
import { ECarrentStatus } from '../../../constant';

const numEntriesPerTable = 10;

export const projectSeed = async (ds: DataSource) => {
  const projectRepo = ds.getRepository(ProjectEntity);
  const taskRepo = ds.getRepository(TaskEntity);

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
      collaborators: faker.helpers.arrayElements(['1', '2', '3']),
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
      projectId: faker.helpers.arrayElement(projectIds),
      collaborators: faker.helpers.arrayElements(['1', '2', '3']),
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
