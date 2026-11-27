
import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards
} from '@nestjs/common';

import { ProductosService } from './productos.service';
import { JwtGuard } from '../acceso/jwt.guard';
import { RolesGuard } from '../acceso/roles.guard';
import { Roles } from '../acceso/roles.decorator';

@Controller('productos')
export class ProductosController {

  constructor(private productosService: ProductosService) {}

  @Get()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  listarProductos() {
    return this.productosService.listarProductos();
  }

  @Get(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 2, 3, 4, 5, 6)
  buscarProducto(@Param('id') id: number) {
    return this.productosService.buscarProducto(id);
  }

  @Post()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  crearProducto(@Body() datos: any) {
    return this.productosService.crearProducto(datos);
  }

  @Put(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 5, 6)
  actualizarProducto(@Param('id') id: number, @Body() datos: any) {
    return this.productosService.actualizarProducto(id, datos);
  }

  @Delete(':id')
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(1, 6)
  eliminarProducto(@Param('id') id: number) {
    return this.productosService.eliminarProducto(id);
  }
}
