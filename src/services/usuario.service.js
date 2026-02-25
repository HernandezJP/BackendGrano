import * as repository from "../repositories/usuario.repository.js";
import { toUsuarioCreateDTO } from "../dtos/usuario/usuario-create.dto.js";
import { toUsuarioUpdateDTO } from "../dtos/usuario/usuario-update.dto.js";
import { toUsuarioResponseDTO } from "../dtos/usuario/usuario-response.dto.js";

export async function GetUsuarios() {
  const usuarios = await repository.FindAll();
  return usuarios.map(toUsuarioResponseDTO);
}

export async function GetUsuario(id) {
  const usuario = await repository.FindById(id);
  if (!usuario) throw new Error("Usuario no encontrado");
  return toUsuarioResponseDTO(usuario);
}

export async function CreateUsuario(data) {
  const dto = new toUsuarioCreateDTO(data);
  return await repository.Create(dto);
}

export async function UpdateUsuario(id, data) {
  const dto = new toUsuarioUpdateDTO(data);
  return await repository.Update(id, dto);
}

export async function DeleteUsuario(id) {
  return await repository.Delete(id);
}