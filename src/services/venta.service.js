import * as repository from "../repositories/venta.repository.js";
import { toVentaCreateDTO } from "../dtos/venta/venta-create.dto.js";
import { toVentaUpdateDTO } from "../dtos/venta/venta-update.dto.js";
import { toVentaResponseDTO } from "../dtos/venta/venta-response.dto.js";

export async function GetVentas() {
  const ventas = await repository.FindAll();
  return ventas.map(toVentaResponseDTO);
}

export async function GetVenta(id) {
  const venta = await repository.FindById(id);
  if (!venta) throw new Error("Venta no encontrada");
  return toVentaResponseDTO(venta);
}

export async function GetVentaDetalle(id) {
  const rows = await repository.FindVentaWithDetalle(id);
  if (!rows || rows.length === 0) throw new Error("Venta no encontrada");

  // Transformamos los datos en un objeto estructurado
  const venta = {
    VEN_VENTA: rows[0][0],
    CLI_CLIENTE: rows[0][1],
    USU_USUARIO: rows[0][2],
    VEN_FECHA: rows[0][3],
    VEN_TOTAL: rows[0][4],
    TIP_TIPO_PAGO: rows[0][5],
    DETALLE: rows.map(r => ({
      DVE_PRODUCTO: r[6],
      PRO_NAME: r[7],
      PRO_PRECIO: r[8],
      DVE_CANTIDAD: r[9],
      DVE_SUBTOTAL: r[10]
    }))
  };

  return venta;
}

export async function CreateVenta(data) {
  if (!data.detalles || data.detalles.length === 0)
    throw new Error("La venta debe tener al menos un detalle");

  return await repository.CreateVentaCompleta(data);
}

export async function UpdateVenta(id, data) {
  const dto = new toVentaUpdateDTO(data);
  return await repository.Update(id, dto);
}

export async function DeleteVenta(id) {
  return await repository.Delete(id);
}