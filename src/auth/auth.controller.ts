import { HttpCode, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { SESSION_COOKIE, cookieOptions } from './session-cookie.js';
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import type { AuthenticatedUser } from './authenticated-user.interface.js';
import { ApiErrorResponses } from '../common/swagger/api-errors.decorator.js';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Registrar usuario (siempre con rol student)' })
  @ApiCreatedResponse({
    description: 'Usuario creado',
    schema: { example: { id: 1, email: 'estudiante@example.com', role: 'student' } },
  })
  @ApiErrorResponses(400, 409)
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // Más estricto que el límite global: esta ruta recibe credenciales.
  // Al sexto intento en un minuto responde 429 Too Many Requests.
  @ApiOperation({ summary: 'Iniciar sesión (máximo 5 intentos por minuto)' })
  @ApiCreatedResponse({
    description: 'Token de acceso y usuario sin contraseña',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: { id: 1, email: 'estudiante@example.com', role: 'student' },
      },
    },
  })
  @ApiErrorResponses(400, 401, 429)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('login')
  async login(
    @Body() loginDto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const session = await this.authService.login(loginDto);
    res.cookie(SESSION_COOKIE, session.accessToken, {
      ...cookieOptions(req),
      maxAge: Number(process.env.JWT_EXPIRES_IN ?? 3600) * 1000,
    });
    return session;
  }

  @ApiOperation({ summary: 'Cerrar sesión (borra la cookie)' })
  @HttpCode(204)
  @Post('logout')
  logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    res.clearCookie(SESSION_COOKIE, cookieOptions(req));
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Identidad del usuario autenticado' })
  @ApiOkResponse({
    schema: { example: { id: 1, email: 'estudiante@example.com', role: 'student' } },
  })
  @ApiErrorResponses(401)
  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@CurrentUser() user: AuthenticatedUser) {
    return user;
  }
}
