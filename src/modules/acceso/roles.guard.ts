
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext) {

    let roles = this.reflector.getAllAndOverride<number[]>('roles', [
      context.getHandler(),
      context.getClass()
    ]);

    if (!roles) {
      return true;
    }

    let request = context.switchToHttp().getRequest();

    let usuario = request.user;

    if (!usuario || !roles.includes(Number(usuario.id_rol))) {
      throw new ForbiddenException('No tienes permisos para realizar esta accion');
    }

    return true;
  }
}
