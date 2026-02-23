import * as service from "../services/cliente.service.js";

export async function GetAll(req, res) {
  try {
    const clientes = await service.GetClientes();
    res.status(200).json(clientes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function GetOne(req, res) {
  try {
    const nit = req.params.nit;
    const cliente = await service.GetCliente(nit);
    res.status(200).json(cliente);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

export async function CreateCliente(req, res) {
  try {
    const result = await service.CreateCliente(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function UpdateCliente(req, res) {
  try {
    const nit = req.params. nit;
    const result = await service.UpdateCliente(nit, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function DeleteCliente(req, res) {
  try {
    const nit = req.params.nit;
    const result = await service.DeleteCliente(nit);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}