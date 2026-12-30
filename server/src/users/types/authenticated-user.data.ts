import type { User } from '../entities/user.entity.js';

export type AuthenticatedUser = Pick<
  User,
  'id' | 'username' | 'email' | 'role'
>;
