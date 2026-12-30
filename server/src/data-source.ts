import 'dotenv/config';
import { DataSource } from 'typeorm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Task } from './tasks/entities/task.entity.js';
import { TaskCategory } from './task-categories/entities/task-category.entity.js';
import { User } from './users/entities/user.entity.js';
import { RefreshToken } from './auth/entities/refresh-token.entity.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Task, TaskCategory, User, RefreshToken],
  migrations: [join(__dirname, 'database/migrations/*{.ts,.js}')],
  synchronize: false,
});
