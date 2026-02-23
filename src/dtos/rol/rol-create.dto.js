export class toCreateRolDTO {
  constructor(data) {
    if (!data.descripcion) {
      throw new Error("La descripcion es obligatoria");
    }

    this.descripcion = data.descripcion;
  }
}