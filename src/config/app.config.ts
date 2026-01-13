import { registerAs } from '@nestjs/config';

export interface AppConfiguration {
  port: number;
  hostname: string;
  nodeEnv: string;
  isDevMode: boolean;
  postgresDb: string;
  postgresHost: string;
  postgresPassword: string;
  postgresPort: number;
  postgresUser: string;
  frontendBaseUrl: string;
  jwtSecret: string;
  accessTokenExpiresIn: string;
  mailUser: string;
  mailAppPassword: string;
  mailHost: string;
  mailPort: number;
}

export const appConfig = registerAs(
  'app',
  (): AppConfiguration => ({
    port: parseInt(process.env.PORT || '4000', 10),
    hostname: process.env.HOSTNAME ?? 'localhost',
    nodeEnv: process.env.NODE_ENV ?? 'development',
    isDevMode: process.env.NODE_ENV === 'development',
    postgresDb: process.env.POSTGRES_DB ?? '',
    postgresHost: process.env.POSTGRES_HOST ?? '',
    postgresPassword: process.env.POSTGRES_PASSWORD ?? '',
    postgresPort: parseInt(process.env.POSTGRES_PORT || '5432', 10),
    postgresUser: process.env.POSTGRES_USER ?? '',
    frontendBaseUrl: `http://${process.env.FRONTEND_BASE_URL}`,
    jwtSecret: process.env.JWT_SECRET ?? '',
    accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m',
    mailUser: process.env.MAIL_USER ?? '',
    mailAppPassword: process.env.MAIL_APP_PASSWORD ?? '',
    mailHost: process.env.MAIL_HOST ?? '',
    mailPort: parseInt(process.env.MAIL_PORT || '465', 10),
  }),
);
