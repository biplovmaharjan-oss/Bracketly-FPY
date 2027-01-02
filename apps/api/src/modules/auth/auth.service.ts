import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { LoginDto } from './login.dto';
import { hashPassword, verifyPassword } from './password';
import { RegisterDto } from './register.dto';

// Only these fields are ever sent back, so the password hash never leaves the server.
const publicFields = { id: true, email: true, displayName: true, role: true, createdAt: true } as const;

export type PublicUser = Prisma.UserGetPayload<{ select: typeof publicFields }>;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<PublicUser> {
    const passwordHash = await hashPassword(dto.password);

    try {
      return await this.prisma.user.create({
        data: { email: dto.email, displayName: dto.displayName, passwordHash },
        select: publicFields,
      });
    } catch (error) {
      // P2002 is Prisma's code for "this value must be unique". Email is the only such field we send.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('This email is already used');
      }
      throw error;
    }
  }

  async login(dto: LoginDto): Promise<{ user: PublicUser; token: string }> {
    const found = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: { ...publicFields, passwordHash: true },
    });

    // Same message for both cases, so it doesn't say which part was wrong.
    if (!found || !(await verifyPassword(dto.password, found.passwordHash))) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const { passwordHash, ...user } = found;
    // The token holds only the user's id. It is signed, so changing it makes it invalid.
    return { user, token: await this.jwt.signAsync({ sub: user.id }) };
  }

  // Returns the token's user, or null if the token is fake, expired or the account is gone.
  // The user is read from the database each time, so a role change works immediately.
  async getUserFromToken(token: string): Promise<PublicUser | null> {
    let userId: string;
    try {
      userId = (await this.jwt.verifyAsync<{ sub: string }>(token)).sub;
    } catch {
      return null;
    }
    return this.prisma.user.findUnique({ where: { id: userId }, select: publicFields });
  }
}
