import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Permissions } from '../decorators/permissions.decorator.js';
import { rbacConfig } from '../rbac.config.js';
import { UserRole } from '../enums/user-role.enum.js';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get(
      Permissions,
      context.getHandler(),
    );
    if (!requiredPermissions) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const role: UserRole = user.role;
    const rolePermissions = rbacConfig[role];

    return requiredPermissions.every((permission) =>
      rolePermissions.includes(permission),
    );
  }
}
