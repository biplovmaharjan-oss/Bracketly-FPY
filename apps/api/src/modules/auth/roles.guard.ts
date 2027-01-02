import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Role } from '@prisma/client';
import type { AuthRequest } from './auth.guard';

// Lists who may use a route, for example @Roles(['ORGANIZER', 'ADMIN']).
export const Roles = Reflector.createDecorator<Role[]>();

// Use after AuthGuard: @UseGuards(AuthGuard, RolesGuard)
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowed = this.reflector.getAllAndOverride(Roles, [context.getHandler(), context.getClass()]);
    const { user } = context.switchToHttp().getRequest<AuthRequest>();
    // If someone forgets to add @Roles, nobody gets in. That is safer than letting everyone in.
    if (!allowed?.includes(user.role)) throw new ForbiddenException('You do not have permission to do this');
    return true;
  }
}
