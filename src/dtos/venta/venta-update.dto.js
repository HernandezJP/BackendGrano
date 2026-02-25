export class toVentaUpdateDTO {
  constructor(data) {
    this.CLI_Cliente = data.CLI_Cliente ?? null;
    this.USU_Usuario = data.USU_Usuario ?? null;
    this.VEN_Fecha = data.VEN_Fecha ?? null;
    this.VEN_Total = data.VEN_Total ?? null;
    this.TIP_Tipo_Pago = data.TIP_Tipo_Pago ?? null;
  }
}