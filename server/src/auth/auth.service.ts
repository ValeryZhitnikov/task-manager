import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import type { JwtPayload } from './interfaces/jwt-payload.interface.js';
import type { SignUpDto } from './dto/auth.dto.js';
import type { AuthenticatedUser } from '../users/types/authenticated-user.data.js';
import { UsersService } from '../users/users.service.js';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(
    identifier: string,
    password: string,
  ): Promise<AuthenticatedUser | null> {
    const user = await this.userService.findByIdentifier(identifier);

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

      if (isPasswordValid) {
        return {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        };
      }
    }

    return null;
  }

  async signIn(user: AuthenticatedUser): Promise<string> {
    const payload: JwtPayload = {
      username: user.username,
      sub: user.id,
      role: user.role,
    };
    return this.jwtService.sign(payload);
  }

  async signUp(user: SignUpDto): Promise<AuthenticatedUser> {
    const saltRounds = 10;
    const { username, email, password } = user;
    const normalizedUsername = normalizeName(username);
    const normalizedEmail = normalizeEmail(email);
    const userByEmail = await this.userService.findByEmail(normalizedEmail);
    const userByName =
      await this.userService.findByUsername(normalizedUsername);

    if (userByName) {
      throw new ConflictException('Пользователь с таким именем уже есть');
    }

    if (userByEmail) {
      throw new ConflictException('Пользователь с таким Email уже есть');
    }
    const passwordHash = await bcrypt.hash(password, saltRounds);

    try {
      const createdUser = await this.userService.create({
        username: normalizedUsername,
        email: normalizedEmail,
        passwordHash,
      });

      return {
        id: createdUser.id,
        username: createdUser.username,
        email: createdUser.email,
        role: createdUser.role,
      };
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException(
          'Пользователь с таким именем или Email уже существует',
        );
      }

      throw error;
    }
  }
}

const normalizeEmail = (email: string) =>
  email.trim().normalize('NFC').toLowerCase();
const normalizeName = (name: string) => name.trim();
