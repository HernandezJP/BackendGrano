export function toProductoResponseDTO(row) {
  return {
    PRO_Producto: row[0],
    PRO_Name: row[1],
    PRO_Precio: row[2],
    PRO_Stock: row[3]
  };
}