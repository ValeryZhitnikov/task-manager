import { UserRole } from './enums/user-role.enum.js';
import { RolePermission } from './enums/role-permission.enum.js';

export const rbacConfig: Record<UserRole, RolePermission[]> = {
  [UserRole.ADMIN]: [
    RolePermission.TASK_CREATE,
    RolePermission.TASK_READ,
    RolePermission.TASK_UPDATE,
    RolePermission.TASK_DELETE,
  ],

  [UserRole.USER]: [RolePermission.TASK_READ],

  [UserRole.REDACTOR]: [RolePermission.TASK_READ, RolePermission.TASK_UPDATE],
};
