import * as service from "../services/rol.service.js";
import { toCreateRolDTO } from "../dtos/rol/rol-create.dto.js";
import { toUpdateRolDTO } from "../dtos/rol/rol-update.dto.js";


export async function GetAll(req, res) {
  try {
    const roles = await service.GetRoles();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function GetOne(req, res) {
  try {
    const rol = await service.GetRol(req.params.id);
    res.json(rol);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
}

export async function Create(req, res) {
  try {
    const dto = new toCreateRolDTO(req.body);
    await service.CreateRol(dto);
    res.json({ message: "Rol creado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function Update(req, res) {
  try {
    const dto = new toUpdateRolDTO(req.body);
    await service.UpdateRol(req.params.id, dto);
    res.json({ message: "Rol actualizado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function Delete(req, res) {
  try {
    await service.DeleteRol(req.params.id);
    res.json({ message: "Rol eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
