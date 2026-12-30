import {
  Controller,
  Request,
  Response,
  Post,
  UseGuards,
  Body,
  Get,
} from '@nestjs/common';
import type { Response as ExpressResponse } from 'express';

import type { AuthenticatedUser } from '../users/types/authenticated-user.data.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { AuthService } from './auth.service.js';
import { Public } from '../common/decorators/public.decorator.js';
import { SignInDto, SignUpDto } from './dto/auth.dto.js';
import type {
  CurrentUserResponse,
  SignInResponse,
  SignOutResponse,
} from './interfaces/auth-response.data.js';
import { UserRole } from '../common/rbac/enums/user-role.enum.js';

type AuthenticatedRequest = {
  user: AuthenticatedUser;
};

type JwtAuthenticatedRequest = {
  user: {
    userId: number;
    username: string;
    role: UserRole;
  };
};

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('sign-in')
  async signIn(
    @Body() _signInDto: SignInDto,
    @Request() req: AuthenticatedRequest,
    @Response({ passthrough: true }) res: ExpressResponse,
  ): Promise<SignInResponse> {
    const accessToken = await this.authService.signIn(req.user);

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 15 * 60 * 1000,
    });

    return {
      message: 'Вход выполнен успешно',
    };
  }

  @Post('sign-out')
  async signOut(
    @Response({ passthrough: true }) res: ExpressResponse,
  ): Promise<SignOutResponse> {
    res.clearCookie('access_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return {
      message: 'Выход выполнен успешно',
    };
  }

  @Public()
  @Post('sign-up')
  async signUp(@Body() signUpDto: SignUpDto): Promise<AuthenticatedUser> {
    return this.authService.signUp(signUpDto);
  }

  @Get('me')
  getUser(@Request() req: JwtAuthenticatedRequest): CurrentUserResponse {
    return req.user;
  }
}
