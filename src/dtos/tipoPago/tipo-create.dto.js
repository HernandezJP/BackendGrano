export class toCreateTipoDTO {
  constructor(data) {
    if (!data.nombre) {
      throw new Error("El tipo de pago es obligatorio");
    }

    this.nombre = data.nombre;
  }
}