import { Module } from '@nestjs/common';
import { ProductosxproveedoresController } from './productosxproveedores.controller';
import { ProductosxproveedoresService } from './productosxproveedores.service';
import { AccesoModule } from '../acceso/acceso.module';

@Module({
  imports: [AccesoModule],
  controllers: [ProductosxproveedoresController],
  providers: [ProductosxproveedoresService]
})
export class ProductosxproveedoresModule {}