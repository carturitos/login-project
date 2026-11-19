import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { LoginDto } from './dto/login.dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/login.dto/register.dto.js';
import { AuthGuard } from './auth.guard.js';
import type { AuthenticatedRequest } from './auth.guard.js'

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}
  
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(
      registerDto.email,
      registerDto.password,
      registerDto.nombre_usuario,
    );
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto.email, loginDto.password);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  getMe(@Req() request: AuthenticatedRequest) {
    const userId = request.user.sub;
    return this.authService.getMe(userId);
  }
 
 @Get()
  getHello(): string {
    return 'Auth Funcionando';
  }
}
