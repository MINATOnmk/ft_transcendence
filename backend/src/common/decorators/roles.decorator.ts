// auth/decorators/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../common/enums/role.enum.js';

export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
