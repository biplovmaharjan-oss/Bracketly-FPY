import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { cookieOptions, TOKEN_COOKIE, TOKEN_DAYS } from './auth.cookie';
import { AuthGuard, type AuthRequest } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';
import { RegisterDto } from './register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // POST /api/auth/register
  // The input has already been checked against RegisterDto before this runs.
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  // POST /api/auth/login
  // Puts the token in a cookie, which the browser then sends with every request.
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    const { user, token } = await this.auth.login(dto);
    response.cookie(TOKEN_COOKIE, token, { ...cookieOptions, maxAge: TOKEN_DAYS * 24 * 60 * 60 * 1000 });
    return user;
  }

  // POST /api/auth/logout
  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(TOKEN_COOKIE, cookieOptions);
  }

  // GET /api/auth/me
  // Who is logged in? Only works with a valid token.
  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() request: AuthRequest) {
    return request.user;
  }
}
