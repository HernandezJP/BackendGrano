import * as service from "../services/venta.service.js";

export async function GetAll(req, res) {
  try {
    const ventas = await service.GetVentas();
    res.status(200).json(ventas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function GetOne(req, res) {
  try {
    const id = req.params.id;
    const venta = await service.GetVenta(id);
    res.status(200).json(venta);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}



export async function GetVentaDetalle(req, res) {
  try {
    const id = req.params.id;
    const venta = await service.GetVentaDetalle(id);
    res.status(200).json(venta);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

export async function CreateVenta(req, res) {
  try {
    const result = await service.CreateVenta(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}



export async function UpdateVenta(req, res) {
  try {
    const id = req.params.id;
    const result = await service.UpdateVenta(id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function DeleteVenta(req, res) {
  try {
    const id = req.params.id;
    const result = await service.DeleteVenta(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}