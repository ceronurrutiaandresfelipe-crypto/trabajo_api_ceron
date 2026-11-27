
import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

// consultas
@Injectable()
export class ProveedoresService {

  async listarProveedores() {
    // select * from proveedores;
    let resultado = await conexion.execute("select * from proveedores");
    return resultado;
  }

  async buscarProveedor(id: number) {
    // select * from proveedores where id=1;
    let res = await conexion.execute(
      "select * from proveedores where id=?",
      [id]
    );
    return res;
  }

  async crearProveedor(datos: any) {
    // insert into proveedores(nombre,direccion,telefono) values (?,?,?);
    let res = await conexion.execute(
      "insert into proveedores(nombre,direccion,telefono) values (?,?,?)",
      [datos.nombre, datos.direccion, datos.telefono]
    );
    return res;
  }

  async actualizarProveedor(id: any, datos: any) {
    // update proveedores set nombre=?, direccion=?, telefono=? where id=?;
    let respuesta = await conexion.execute(
      "update proveedores set nombre=?, direccion=?, telefono=? where id=?",
      [datos.nombre, datos.direccion, datos.telefono, id]
    );
    return respuesta;
  }

  async eliminarProveedor(id: any) {
    // delete from proveedores where id=1;
    let respuesta = await conexion.execute(
      "delete from proveedores where id=?",
      [id]
    );
    return respuesta;
  }

}
