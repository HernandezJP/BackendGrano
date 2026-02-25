export class toProductoCreateDTO {
  constructor(data) {
    if (!data.PRO_Name) throw new Error("El nombre es obligatorio");
    if (data.PRO_Precio == null) throw new Error("El precio es obligatorio");
    if (data.PRO_Stock == null) throw new Error("El stock es obligatorio");

    this.PRO_Name = data.PRO_Name;
    this.PRO_Precio = data.PRO_Precio;
    this.PRO_Stock = data.PRO_Stock;
  }
}