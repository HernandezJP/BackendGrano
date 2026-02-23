export class toClienteUpdateDTO {
  constructor(data) {
    this.CLI_Primer_Nombre = data.CLI_Primer_Nombre || null;
    this.CLI_Segundo_Nombre = data.CLI_Segundo_Nombre || null;
    this.CLI_Primer_Apellido = data.CLI_Primer_Apellido || null;
    this.CLI_Segundo_Apellido = data.CLI_Segundo_Apellido || null;
    this.CLI_NIT = data.CLI_NIT || null;
    this.CLI_Correo_Electronico = data.CLI_Correo_Electronico || null;
    this.CLI_Telefono_Celular = data.CLI_Telefono_Celular || null;
    this.CLI_Departamento = data.CLI_Departamento || null;
    this.CLI_Municipio = data.CLI_Municipio || null;
    this.CLI_Colonia = data.CLI_Colonia || null;
    this.CLI_Numero_Calle = data.CLI_Numero_Calle || null;
    this.CLI_Numero_Casa = data.CLI_Numero_Casa || null;
  }
}