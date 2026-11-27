import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards
} from '@nestjs/common';

import { ProductosxproveedoresService } from './productosxproveedores.service';
import { JwtGuard } from '../acceso/jwt.guard';
import { RolesGuard } from '../acceso/roles.guard';
import { Roles } from '../acceso/roles.decorator';

@Controller('productosxproveedores')
export class ProductosxproveedoresController {
  constructor(
    private productosxproveedoresService: ProductosxproveedoresService
  ) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  listar() {
    return this.productosxproveedoresService.listarProductosxproveedores();
  }

  @Get(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  buscar(@Param('id') id: number) {
    return this.productosxproveedoresService.buscarProductosxproveedores(id);
  }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  crear(@Body() datos: any) {
    return this.productosxproveedoresService.crearProductosxproveedores(datos);
  }

  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  actualizar(@Param('id') id: number, @Body() datos: any) {
    return this.productosxproveedoresService.actualizarProductosxproveedores(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  eliminar(@Param('id') id: number) {
    return this.productosxproveedoresService.eliminarProductosxproveedores(id);
  }
}