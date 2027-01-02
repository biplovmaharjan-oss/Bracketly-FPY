import { Transform } from 'class-transformer';
import { IsEmail, IsString, Length, MinLength } from 'class-validator';

// The data someone must send to create an account, with the rules for each field.
export class RegisterDto {
  // Lowercase, so Ram@gmail.com and ram@gmail.com count as the same email.
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail({}, { message: 'Enter a valid email address' })
  email!: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Display name must be text' })
  @Length(2, 30, { message: 'Display name must be 2 to 30 characters' })
  displayName!: string;

  // Not trimmed, because spaces can be part of a password.
  @IsString({ message: 'Password must be text' })
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password!: string;
}
