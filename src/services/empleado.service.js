import * as repository from "../repositories/empleado.repository.js";
import { toResponseEmpleadoDTO } from "../dtos/empleado/empleado-response.dto.js";
import {toCreateEmpleadoDTO} from "../dtos/empleado/empleado-create.dto.js";
import {toEmpleadoUpdateDTO} from "../dtos/empleado/empleado-update.dto.js";


export async function GetEmpleados(){
    const empleados = await repository.FindAll();
    return empleados.map(toResponseEmpleadoDTO);
}

export async function GetEmpleado(id){
    const empleado = await repository.FindById(id);
    if (!empleado) throw new Error("Empleado no encontrado");
    return toEmpleadoResponseDTO(empleado);
}

export async function CreateEmpleado(data){
    const empleadoDTO = new toCreateEmpleadoDTO(data);
    const result = await repository.Create(empleadoDTO);
    return result;
}

export async function UpdateEmpleado(id, data){
    const empleadoDTO = new toEmpleadoUpdateDTO(data);
    const result = await repository.Update(id, empleadoDTO);
    return result;
}

export async function DeleteEmpleado(id){
    await repository.Delete(id)
}