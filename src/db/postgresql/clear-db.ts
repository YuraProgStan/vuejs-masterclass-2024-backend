import 'dotenv/config';
import 'reflect-metadata';
import { createDataSourceOptionsFromEnv } from './create-data-source';
import { DataSource } from 'typeorm';

async function clearDatabase() {
  const dataSource = new DataSource(
    createDataSourceOptionsFromEnv(process.env),
  );

  console.log('dataSource = ', dataSource);

  try {
    await dataSource.initialize();
    console.log('Database connected');

    const entities = dataSource.entityMetadatas;

    for (const entity of entities) {
      const tableName = entity.tableName;
      console.log(`Clearing table: ${tableName}`);
      await dataSource.query(
        `TRUNCATE TABLE "${tableName}" RESTART IDENTITY CASCADE;`,
      );
    }

    console.log('All tables cleared');
    await dataSource.destroy();
  } catch (err) {
    console.error('Error clearing database:', err);
    process.exit(1);
  }
}

clearDatabase();
