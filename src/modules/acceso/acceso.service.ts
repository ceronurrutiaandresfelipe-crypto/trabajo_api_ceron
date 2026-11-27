import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { conexion } from '../../db/db';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AccesoService {

  constructor(private jwtService: JwtService) {}

  async registrar(datos: any) {

    let res: any = await conexion.execute(
      "select * from usuarios where correo=?",
      [datos.correo]
    );

    if (res[0].length > 0) {
      return { mensaje: "El correo ya esta registrado" };
    }

    let password = await bcrypt.hash(datos.password, 10);

    let resultado = await conexion.execute(
      "insert into usuarios(nombre,apellido,correo,password,id_rol) values (?,?,?,?,?)",
      [datos.nombre, datos.apellido, datos.correo, password, 2]
    );

    return {
      mensaje: "Usuario registrado correctamente",
      resultado: resultado
    };
  }

  async login(datos: any) {

    let res: any = await conexion.execute(
      "select * from usuarios where correo=?",
      [datos.correo]
    );

    if (res[0].length === 0) {
      throw new UnauthorizedException("Correo o contraseña incorrectos");
    }

    let usuario = res[0][0];

    let verificar = await bcrypt.compare(datos.password, usuario.password);

    if (!verificar) {
      throw new UnauthorizedException("Correo o contraseña incorrectos");
    }

    let payload = {
      id: usuario.id,
      correo: usuario.correo,
      id_rol: usuario.id_rol
    };

    let token = await this.jwtService.signAsync(payload);

    return {
      mensaje: "Inicio de sesion correcto",
      token: token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        id_rol: usuario.id_rol
      }
    };
  }
}
