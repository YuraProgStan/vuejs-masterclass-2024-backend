import 'dotenv/config';
import 'reflect-metadata';
import { execSync } from 'child_process';
import { createDataSourceOptionsFromEnv } from './create-data-source';
import { DataSource } from 'typeorm';

async function dropAndCreateDatabase() {
  const dbName = process.env.POSTGRES_DB;
  const user = process.env.POSTGRES_USER;
  const password = process.env.POSTGRES_PASSWORD;
  const host = process.env.POSTGRES_HOST || 'localhost';

  if (!dbName || !user || !password) {
    console.error('POSTGRES_DB, POSTGRES_USER or POSTGRES_PASSWORD is missing in .env');
    process.exit(1);
  }

  const env = {
    ...process.env,
    PGPASSWORD: password,
  };

  try {
    console.log(`Dropping database "${dbName}"...`);

    execSync(
      `psql -h ${host} -U ${user} -c "DROP DATABASE IF EXISTS \\"${dbName}\\";"`,
      { stdio: 'inherit', env }
    );

    console.log(`Creating database "${dbName}"...`);

    execSync(
      `psql -h ${host} -U ${user} -c "CREATE DATABASE \\"${dbName}\\";"`,
      { stdio: 'inherit', env }
    );

    console.log('Database dropped and created successfully ✔️');

    const dataSource = new DataSource(
      createDataSourceOptionsFromEnv(process.env),
    );

    await dataSource.initialize();
    console.log('Database connection OK (empty DB).');

    await dataSource.destroy();
    process.exit(0);
  } catch (err) {
    console.error('Error during drop/create:', err);
    process.exit(1);
  }
}

dropAndCreateDatabase();
