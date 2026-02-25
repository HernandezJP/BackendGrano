export class toProductoUpdateDTO {
  constructor(data) {
    this.PRO_Name = data.PRO_Name ?? null;
    this.PRO_Precio = data.PRO_Precio ?? null;
    this.PRO_Stock = data.PRO_Stock ?? null;
  }
}