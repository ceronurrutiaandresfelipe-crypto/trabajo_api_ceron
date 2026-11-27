
import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

// consultas
@Injectable()
export class UsuariosService {

  async listarUsuarios() {
    // select * from usuarios;
    let resultado = await conexion.execute("select * from usuarios");
    return resultado;
  }

  async buscarUsuario(id: number) {
    // select * from usuarios where id=1;
    let res = await conexion.execute(
      "select * from usuarios where id=?",
      [id]
    );
    return res;
  }

  async crearUsuario(datos: any) {
    // insert into usuarios(nombre,apellido,correo,password,id_rol) values (?,?,?,?,?);
    let res = await conexion.execute(
      "insert into usuarios(nombre,apellido,correo,password,id_rol) values (?,?,?,?,?)",
      [
        datos.nombre,
        datos.apellido,
        datos.correo,
        datos.password,
        datos.id_rol
      ]
    );
    return res;
  }

  async actualizarUsuario(id: any, datos: any) {
    // update usuarios set nombre=?, apellido=?, correo=?, password=?, id_rol=? where id=?;
    let respuesta = await conexion.execute(
      "update usuarios set nombre=?, apellido=?, correo=?, password=?, id_rol=? where id=?",
      [
        datos.nombre,
        datos.apellido,
        datos.correo,
        datos.password,
        datos.id_rol,
        id
      ]
    );
    return respuesta;
  }

  async eliminarUsuario(id: any) {
    // delete from usuarios where id=1;
    let respuesta = await conexion.execute(
      "delete from usuarios where id=?",
      [id]
    );
    return respuesta;
  }

}
