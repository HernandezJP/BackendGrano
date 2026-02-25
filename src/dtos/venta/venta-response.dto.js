    export function toVentaResponseDTO(row) {
  return {
    VEN_Venta: row[0],
    CLI_Cliente: row[1],
    USU_Usuario: row[2],
    VEN_Fecha: row[3],
    VEN_Total: row[4],
    TIP_Tipo_Pago: row[5]
  };
}