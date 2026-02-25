import * as service from "../services/usuario.service.js";

export async function GetAll(req, res) {
  try {
    const usuarios = await service.GetUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function GetOne(req, res) {
  try {
    const id = req.params.id;
    const usuario = await service.GetUsuario(id);
    res.status(200).json(usuario);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

export async function CreateUsuario(req, res) {
  try {
    const result = await service.CreateUsuario(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function UpdateUsuario(req, res) {
  try {
    const id = req.params.id;
    const result = await service.UpdateUsuario(id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function DeleteUsuario(req, res) {
  try {
    const id = req.params.id;
    const result = await service.DeleteUsuario(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}