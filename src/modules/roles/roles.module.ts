import { Module } from '@nestjs/common';
import { RolesController } from './roles.controller';
import { RolesService } from './roles.service';
import { AccesoModule } from '../acceso/acceso.module';

@Module({
  imports: [AccesoModule],
  controllers: [RolesController],
  providers: [RolesService]
})
export class RolesModule {} 