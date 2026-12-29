import { IsEmail, IsString, Length, Matches, MaxLength } from 'class-validator';

export class SignUpDto {
  @IsString()
  @Length(3, 30)
  @Matches(/^[a-zA-Z0-9_]+$/)
  username: string;

  @IsEmail()
  @MaxLength(255)
  email: string;

  @IsString()
  @Length(8, 72)
  password: string;
}

export class SignInDto {
  @IsString()
  @Length(1, 255)
  identifier: string;

  @IsString()
  @Length(1, 72)
  password: string;
}
