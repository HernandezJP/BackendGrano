import * as repository from "../repositories/cliente.repository.js";
import { toClienteCreateDTO } from "../dtos/cliente/cliente-create.dto.js";
import { toClienteUpdateDTO } from "../dtos/cliente/cliente-update.dto.js";
import { toClienteResponseDTO } from "../dtos/cliente/cliente-response.dto.js";

export async function GetClientes() {
  const clientes = await repository.FindAll();
  return clientes.map(toClienteResponseDTO);
}

export async function GetCliente(nit) {
  const cliente = await repository.FindById(nit);
  if (!cliente) throw new Error("Cliente no encontrado");
  return toClienteResponseDTO(cliente);
}

export async function CreateCliente(data) {
  const dto = new toClienteCreateDTO(data);
  const result = await repository.Create(dto);
  return result;
}

export async function UpdateCliente(nit, data) {
  const dto = new toClienteUpdateDTO(data);
  const result = await repository.Update(nit, dto);
  return result;
}

export async function DeleteCliente(nit) {
  const result = await repository.Delete(nit);
  return result;
}