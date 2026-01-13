import 'dotenv/config';
import { DataSource } from 'typeorm';
import { createDataSourceOptionsFromEnv } from '../create-data-source';
import { projectSeed } from './project.seed';
import { roleSeed } from './role.seed';

const run = async () => {
  const ds = new DataSource(createDataSourceOptionsFromEnv(process.env));
  await ds.initialize();

  console.log('DB connected. Running seeds...');

  await roleSeed(ds);
  await projectSeed(ds);

  await ds.destroy();
  console.log('Seeding complete');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
