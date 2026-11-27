
import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

// consultas
@Injectable()
export class ProductosService {

  async listarProductos() {
    // select * from productos;
    let resultado = await conexion.execute("select * from productos");
    return resultado;
  }

  async buscarProducto(id: number) {
    // select * from productos where id=1;
    let res = await conexion.execute(
      "select * from productos where id=?",
      [id]
    );
    return res;
  }

  async crearProducto(datos: any) {
    // insert into productos(nombre,precio,descripcion) values (?,?,?);
    let res = await conexion.execute(
      "insert into productos(nombre,precio,descripcion) values (?,?,?)",
      [datos.nombre, datos.precio, datos.descripcion]
    );
    return res;
  }

  async actualizarProducto(id: any, datos: any) {
    // update productos set nombre=?, precio=?, descripcion=? where id=?;
    let respuesta = await conexion.execute(
      "update productos set nombre=?, precio=?, descripcion=? where id=?",
      [datos.nombre, datos.precio, datos.descripcion, id]
    );
    return respuesta;
  }

  async eliminarProducto(id: any) {
    // delete from productos where id=1;
    let respuesta = await conexion.execute(
      "delete from productos where id=?",
      [id]
    );
    return respuesta;
  }

}
