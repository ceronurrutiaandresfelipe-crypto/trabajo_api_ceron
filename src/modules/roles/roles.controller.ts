import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards
} from '@nestjs/common';

import { RolesService } from './roles.service';
import { JwtGuard } from '../acceso/jwt.guard';
import { RolesGuard } from '../acceso/roles.guard';
import { Roles } from '../acceso/roles.decorator';

@Controller('roles')
export class RolesController {
  constructor(private rolesService: RolesService) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  listarRoles() {
    return this.rolesService.listarRol();
  }

  @Get(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  buscarRol(@Param('id') id: number) {
    return this.rolesService.buscarRol(id);
  }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  crearRol(@Body() datos: any) {
    return this.rolesService.crearRol(datos);
  }

  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  actualizarRol(@Param('id') id: number, @Body() datos: any) {
    return this.rolesService.actualizarRol(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  eliminarRol(@Param('id') id: number) {
    return this.rolesService.eliminarRol(id);
  }
}