import { Module } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { AccesoModule } from '../acceso/acceso.module';

@Module({
  imports: [AccesoModule],
  providers: [ProductosService],
  controllers: [ProductosController]
})
export class ProductosModule {}
