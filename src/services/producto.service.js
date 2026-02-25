import * as repository from "../repositories/producto.repository.js";
import { toProductoCreateDTO } from "../dtos/producto/producto-create.dto.js";
import { toProductoUpdateDTO } from "../dtos/producto/producto-update.dto.js";
import { toProductoResponseDTO } from "../dtos/producto/producto-response.dto.js";

export async function GetProductos() {
  const productos = await repository.FindAll();
  return productos.map(toProductoResponseDTO);
}

export async function GetProducto(id) {
  const producto = await repository.FindById(id);
  if (!producto) throw new Error("Producto no encontrado");
  return toProductoResponseDTO(producto);
}

export async function CreateProducto(data) {
  const dto = new toProductoCreateDTO(data);
  const result = await repository.Create(dto);
  return result;
}

export async function UpdateProducto(id, data) {
  const dto = new toProductoUpdateDTO(data);
  const result = await repository.Update(id, dto);
  return result;
}

export async function DeleteProducto(id) {
  const result = await repository.Delete(id);
  return result;
}