import { Injectable, UnauthorizedException, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

interface UsuarioLogin {
  id: number;
  email: string;
  password_hash: string;
}

export interface UsuarioPerfil {
  id: number;
  email: string;
  nombre_usuario: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService,
  ) {}
  async login(email: string, password: string) {
    const resultado = await this.databaseService.query<UsuarioLogin>(
      'SELECT id, email, password_hash FROM usuarios WHERE email = $1',
      [email],

    );
    const usuarioEncontrado = resultado.rows[0];

    if (!usuarioEncontrado) {
      this.logger.warn('Login fallido: credenciales inválidas');
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const passwordValida = await bcrypt.compare(
      password,
      usuarioEncontrado.password_hash,
    );  

    if (!passwordValida) {
      this.logger.warn('Login fallido: credenciales inválidas');
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    // Firmar el token JWT con la información del usuario
    const accessToken = await this.jwtService.signAsync({ 
      sub: usuarioEncontrado.id,
    });

    return {
      message: 'Inicio de sesión correcto',
      access_token: accessToken,
      user: {
        id: usuarioEncontrado.id,
        email: usuarioEncontrado.email,
      },
    };
  };

  async register(email: string, password: string, nombre_usuario: string) {
    const password_hash = await bcrypt.hash(password, 10);

    try {
      const resultado = await this.databaseService.query<UsuarioLogin>(
        'INSERT INTO usuarios (email, password_hash, nombre_usuario) VALUES ($1, $2, $3) RETURNING id, email, password_hash',
        [email, password_hash, nombre_usuario],
      );
  
      const usuarioCreado = resultado.rows[0];
  
      return {
        message: 'Registro exitoso',
        user: {
          id: usuarioCreado.id,
          email: usuarioCreado.email,
        },
      };
    } catch (error: unknown) {
        if (
          typeof error === 'object' &&
          error !== null &&
          'code' in error &&
          'constraint' in error &&
          error.code === '23505' &&
          error.constraint === 'usuarios_email_key'
        ) {
          throw new ConflictException('El correo ya está registrado');
        }
      throw error;
    }

  };

  async getMe(userId: number) {
    const resultado = await this.databaseService.query<UsuarioPerfil>(
      'SELECT id, email, nombre_usuario FROM usuarios WHERE id = $1',
      [userId]
    );

    const usuarioEncontrado = resultado.rows[0];
    
    if (!usuarioEncontrado) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return usuarioEncontrado;
  }
}
