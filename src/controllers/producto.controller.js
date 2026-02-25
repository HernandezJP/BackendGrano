import * as service from "../services/producto.service.js";

export async function GetAll(req, res) {
  try {
    const productos = await service.GetProductos();
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function GetOne(req, res) {
  try {
    const id = req.params.id;
    const producto = await service.GetProducto(id);
    res.status(200).json(producto);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

export async function CreateProducto(req, res) {
  try {
    const result = await service.CreateProducto(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function UpdateProducto(req, res) {
  try {
    const id = req.params.id;
    const result = await service.UpdateProducto(id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function DeleteProducto(req, res) {
  try {
    const id = req.params.id;
    const result = await service.DeleteProducto(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}