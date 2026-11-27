import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

// consultas
@Injectable()
export class ProductosxproveedoresService {

  async listarProductosxproveedores() {
    let resultado = await conexion.execute("select * from productosxproveedores");
    return resultado;
  }

  async buscarProductosxproveedores(id: number) {
    let res = await conexion.execute("select * from productosxproveedores where id=?", [id]);
    return res;
  }

  async crearProductosxproveedores(datos: any) {
    let res = await conexion.execute(
      "insert into productosxproveedores(fecha,preciototal,id_producto,id_proveedor) values (?,?,?,?)",
      [datos.fecha, datos.preciototal, datos.id_producto, datos.id_proveedor]
    );
    return res;
  }

  async actualizarProductosxproveedores(id: any, datos: any) {
    let respuesta = await conexion.execute(
      "update productosxproveedores set fecha=?, preciototal=?, id_producto=?, id_proveedor=? where id=?",
      [datos.fecha, datos.preciototal, datos.id_producto, datos.id_proveedor, id]
    );
    return respuesta;
  }

  async eliminarProductosxproveedores(id: any) {
    let respuesta = await conexion.execute("delete from productosxproveedores where id=?", [id]);
    return respuesta;
  }
}