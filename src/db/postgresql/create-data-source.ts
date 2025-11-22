import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { ProjectEntity } from './entity/project.entity';

export const createDataSource = (configService: ConfigService): DataSource => {
  return new DataSource({
    type: 'postgres',
    host: configService.get<string>('app.postgresHost'),
    port: configService.get<number>('app.postgresPort'),
    username: configService.get<string>('app.postgresUser'),
    password: configService.get<string>('app.postgresPassword'),
    database: configService.get<string>('app.postgresDb'),
    entities: [ProjectEntity],
    migrations: [],
    synchronize: true,
    logging: true,
    // ssl: {
    //   rejectUnauthorized: false,
    // },
  });
};
