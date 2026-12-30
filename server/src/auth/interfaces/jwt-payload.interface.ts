import { UserRole } from '../../common/rbac/enums/user-role.enum.js';

export interface JwtPayload {
  sub: number;
  username: string;
  role: UserRole;
}
