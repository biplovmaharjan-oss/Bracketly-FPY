import type { CookieOptions, Request } from 'express';

export const TOKEN_COOKIE = 'bracketly_token';
export const TOKEN_DAYS = 7;

export const cookieOptions: CookieOptions = {
  httpOnly: true, // JavaScript on the page can't read the token
  sameSite: 'lax', // other websites can't send requests using this login
  secure: process.env.NODE_ENV === 'production', // HTTPS only once the site is online
};

// Finds our token in the request's Cookie header.
export function readToken(request: Request): string | undefined {
  const cookies = request.headers.cookie?.split('; ') ?? [];
  return cookies.find((cookie) => cookie.startsWith(`${TOKEN_COOKIE}=`))?.slice(TOKEN_COOKIE.length + 1);
}
