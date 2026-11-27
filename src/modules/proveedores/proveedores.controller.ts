import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards
} from '@nestjs/common';

import { ProveedoresService } from './proveedores.service';
import { JwtGuard } from '../acceso/jwt.guard';
import { RolesGuard } from '../acceso/roles.guard';
import { Roles } from '../acceso/roles.decorator';

@Controller('proveedores')
export class ProveedoresController {
  constructor(private proveedoresService: ProveedoresService) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  listarProveedores() {
    return this.proveedoresService.listarProveedores();
  }

  @Get(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  buscarProveedor(@Param('id') id: number) {
    return this.proveedoresService.buscarProveedor(id);
  }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  crearProveedor(@Body() datos: any) {
    return this.proveedoresService.crearProveedor(datos);
  }

  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  actualizarProveedor(@Param('id') id: number, @Body() datos: any) {
    return this.proveedoresService.actualizarProveedor(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  eliminarProveedor(@Param('id') id: number) {
    return this.proveedoresService.eliminarProveedor(id);
  }
}