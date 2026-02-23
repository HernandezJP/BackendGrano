import * as service from "../services/tipo.service.js";
import { toCreateTipoDTO } from "../dtos/tipoPago/tipo-create.dto.js";
import { toUpdateTipoDTO } from "../dtos/tipoPago/tipo-update.dto.js";

export async function GetAll(req, res) {
    try {
        const tipos = await service.GetTipos();
        res.json(tipos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function GetById(req, res) {
    try {
        const tipo = await service.GetTipo(req.params.id);
        res.json(tipo);
    } catch (error) {
        res.status(404).json({error: error.message});
    }
}

export async function Create(req, res) {
    try {
        const dto = new toCreateTipoDTO(req.body);
        await service.CreateTipo(dto);
        res.json({ message: "Tipo de pago creado correctamente" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export async function Update(req, res) {
    try {
        const dto = new toUpdateTipoDTO(req.body);
        await service.UpdateTipo(req.params.id, dto)
        res.json({message: "Tipo de pago actualizado correctamente"})
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export async function Delete(req, res) {
  try {
    await service.DeleteTipo(req.params.id);
    res.json({ message: "Tipo de pago eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}