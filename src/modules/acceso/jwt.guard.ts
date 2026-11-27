import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException
} 
from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtGuard implements CanActivate {

  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext) {

    let request = context.switchToHttp().getRequest();

    let auth = request.headers.authorization;

    if (!auth || !auth.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    let token = auth.split(' ')[1];

    try {
      let usuario = await this.jwtService.verifyAsync(token);

      request.user = usuario;

      return true;

    } catch (error) {
      throw new UnauthorizedException('Token invalido o vencido');
    }
  }
}
