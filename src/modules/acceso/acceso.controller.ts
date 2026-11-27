
import { Controller, Post, Body } from '@nestjs/common';
import { AccesoService } from './acceso.service';

@Controller('acceso')
export class AccesoController {

  constructor(private accesoService: AccesoService) {}

  @Post('registrar')
  registrar(@Body() datos: any) {
    return this.accesoService.registrar(datos);
  }

  @Post('login')
  login(@Body() datos: any) {
    return this.accesoService.login(datos);
  }
}
