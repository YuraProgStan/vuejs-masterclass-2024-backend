import { DataSource, DataSourceOptions } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { ProjectEntity } from './entity/project.entity';
import { TaskEntity } from './entity/task.entity';
import { UserEntity } from './entity/user.entity';
import { RoleEntity } from './entity/role.entity';
import { TokenEntity } from './entity/token.entity';

export const createDataSource = (configService: ConfigService): DataSource => {
  return new DataSource({
    type: 'postgres',
    host: configService.get<string>('app.postgresHost'),
    port: configService.get<number>('app.postgresPort'),
    username: configService.get<string>('app.postgresUser'),
    password: configService.get<string>('app.postgresPassword'),
    database: configService.get<string>('app.postgresDb'),
    entities: [ProjectEntity, TaskEntity, UserEntity, RoleEntity, TokenEntity],
    migrations: [],
    synchronize: true,
    logging: true,
    // ssl: {
    //   rejectUnauthorized: false,
    // },
  });
};

export const createDataSourceOptionsFromEnv = (
  env: NodeJS.ProcessEnv,
): DataSourceOptions => {
  return {
    type: 'postgres',
    host: env.POSTGRES_HOST,
    port: Number(env.POSTGRES_PORT),
    username: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
    entities: [ProjectEntity, TaskEntity, UserEntity, RoleEntity, TokenEntity],
    migrations: [],
    synchronize: true,
    logging: true,
  };
};
