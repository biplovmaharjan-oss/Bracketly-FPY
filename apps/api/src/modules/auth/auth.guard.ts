import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { readToken } from './auth.cookie';
import { AuthService, type PublicUser } from './auth.service';

export type AuthRequest = Request & { user: PublicUser };

// Put @UseGuards(AuthGuard) on a route to allow only logged-in users.
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const token = readToken(request);
    const user = token ? await this.auth.getUserFromToken(token) : null;
    if (!user) throw new UnauthorizedException('Please log in');

    request.user = user; // the route can now use request.user
    return true;
  }
}
