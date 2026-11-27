import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';
import { UsuariosService } from './usuarios.service';
import { AccesoModule } from '../acceso/acceso.module';

@Module({
  imports: [AccesoModule],
  controllers: [UsuariosController],
  providers: [UsuariosService]
})
export class UsuariosModule {}