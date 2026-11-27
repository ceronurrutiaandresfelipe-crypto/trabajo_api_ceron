
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AccesoController } from './acceso.controller';
import { AccesoService } from './acceso.service';
import { JwtGuard } from './jwt.guard';
import { RolesGuard } from './roles.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: 'CLAVE_SECRETA_API_2026',
      signOptions: { expiresIn: '1d' }
    })
  ],
  controllers: [AccesoController],
  providers: [AccesoService, JwtGuard, RolesGuard],
  exports: [JwtModule, JwtGuard, RolesGuard]
})
export class AccesoModule {}
