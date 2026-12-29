import { Controller, Request, Post, UseGuards, Body } from '@nestjs/common';
import type { AuthenticatedUser } from '../users/types/authenticated-user.data.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { AuthService } from './auth.service.js';
import { Public } from './decorators/public.decorator.js';
import { SignInDto, SignUpDto } from './dto/auth.dto.js';

type AuthenticatedRequest = {
  user: AuthenticatedUser;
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
  ) {
    return this.authService.signIn(req.user);
  }

  @Public()
  @Post('sign-up')
  async signUp(@Body() signUpDto: SignUpDto) {
    return this.authService.signUp(signUpDto);
  }
}
