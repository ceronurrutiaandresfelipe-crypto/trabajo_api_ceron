import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';
//consultas
@Injectable()
export class RolesService {
  async listarRol(){
    //select * from roles;
    let resultado=await conexion.execute("select * from roles")
    console.log("resultadosssssssssssss...."+resultado)
    return resultado
  }
  async buscarRol(id:number){
    //select * from roles where id=2
    let res= await conexion.execute("select * from roles where id=?",[id])
    return res
  }

  async crearRol(datos:any){
    let res=await conexion.execute("insert into roles(nombre,descripcion) values (?,?)",[datos.nombre,datos.descripcion])
    return res
    //insert into roles(nombre,descripcion) values ('superadmin','el rol que administra');
  }

  async actualizarRol(id:any,datos:any){
    //update roles set nombre='admin', descripcion='el rol que administra' where id=1;
    let respuesta=await conexion.execute('update roles set nombre=?, descripcion=? where id=?',[datos.nombre,datos.descripcion,id])
    return respuesta
  }
  async eliminarRol(id:any){
    //delete from roles where id=1;
    let respuesta=await conexion.execute('delete from roles where id=?',[id])
    return respuesta
  }

}