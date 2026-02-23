import * as repository from "../repositories/tipo.repository.js";
import { toTipoResponse } from "../dtos/tipoPago/tipo-response.dto.js";

export async function GetTipos() {
  const tipos = await repository.FindAll();
  return tipos.map(toTipoResponse);
}

export async function GetTipo(id){
    const tipo =await repository.FindById(id)
    if (!tipo) throw new Error("Tipo de pago no encontrado");
    return toTipoResponse(tipo);
}

export async function CreateTipo(data) {
    await repository.Create( data.nombre);
}

export async function UpdateTipo(id, data) {
  await repository.UpdateById(id, data.nombre);
}

export async function DeleteTipo(id) {
  await repository.DeleteById(id);
}   