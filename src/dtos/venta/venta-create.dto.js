export class toVentaCreateDTO {
  constructor(data) {
    if (!data.CLI_Cliente) throw new Error("El cliente es obligatorio");
    if (!data.USU_Usuario) throw new Error("El usuario es obligatorio");
    if (!data.VEN_Fecha) throw new Error("La fecha es obligatoria");
    if (!data.VEN_Total) throw new Error("El total es obligatorio");
    if (!data.TIP_Tipo_Pago) throw new Error("El tipo de pago es obligatorio");

    this.CLI_Cliente = data.CLI_Cliente;
    this.USU_Usuario = data.USU_Usuario;
    this.VEN_Fecha = data.VEN_Fecha;
    this.VEN_Total = data.VEN_Total;
    this.TIP_Tipo_Pago = data.TIP_Tipo_Pago;
  }
}