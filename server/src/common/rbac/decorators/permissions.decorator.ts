import { Reflector } from '@nestjs/core';
import { RolePermission } from '../enums/role-permission.enum.js';

export const Permissions = Reflector.createDecorator<RolePermission[]>();
