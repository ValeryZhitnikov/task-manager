import type { User } from '../entities/user.entity.js';

export type CreateUserData = Pick<User, 'username' | 'email' | 'passwordHash'>;
