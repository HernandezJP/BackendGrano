import * as repository from "../repositories/rol.repository.js";
import { toRolResponse } from "../dtos/rol/rol-response.dto.js";


export async function GetRoles() {
  const roles = await repository.FindAll();
  return roles.map(toRolResponse);
}

export async function GetRol(id) {
  const rol = await repository.FindById(id);
  if (!rol) throw new Error("Rol no encontrado");
  return toRolResponse(rol);
}

export async function CreateRol(data) {
  await repository.Create( data.descripcion);
}

export async function UpdateRol(id, data) {
  await repository.UpdateById(id, data.descripcion);
}

export async function DeleteRol(id) {
  await repository.DeleteById(id);
}
