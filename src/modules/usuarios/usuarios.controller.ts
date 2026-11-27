import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards
} from '@nestjs/common';

import { UsuariosService } from './usuarios.service';
import { JwtGuard } from '../acceso/jwt.guard';
import { RolesGuard } from '../acceso/roles.guard';
import { Roles } from '../acceso/roles.decorator';

@Controller('usuarios')
export class UsuariosController {
  constructor(private usuariosService: UsuariosService) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  listarUsuarios() {
    return this.usuariosService.listarUsuarios();
  }

  @Get(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  buscarUsuario(@Param('id') id: number) {
    return this.usuariosService.buscarUsuario(id);
  }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  crearUsuario(@Body() datos: any) {
    return this.usuariosService.crearUsuario(datos);
  }

  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  actualizarUsuario(@Param('id') id: number, @Body() datos: any) {
    return this.usuariosService.actualizarUsuario(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  eliminarUsuario(@Param('id') id: number) {
    return this.usuariosService.eliminarUsuario(id);
  }
}