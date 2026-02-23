export class toClienteCreateDTO {
  constructor(data) {
    if (!data.CLI_Primer_Nombre) throw new Error("El primer nombre es obligatorio");
    if (!data.CLI_Primer_Apellido) throw new Error("El primer apellido es obligatorio");
    if (!data.CLI_NIT) throw new Error("El NIT es obligatorio");
    if (!data.CLI_Correo_Electronico) throw new Error("El correo es obligatorio");
    if (!data.CLI_Telefono_Celular) throw new Error("El teléfono es obligatorio");

    this.CLI_Primer_Nombre = data.CLI_Primer_Nombre;
    this.CLI_Segundo_Nombre = data.CLI_Segundo_Nombre || null;
    this.CLI_Primer_Apellido = data.CLI_Primer_Apellido;
    this.CLI_Segundo_Apellido = data.CLI_Segundo_Apellido || null;
    this.CLI_NIT = data.CLI_NIT;
    this.CLI_Correo_Electronico = data.CLI_Correo_Electronico;
    this.CLI_Telefono_Celular = data.CLI_Telefono_Celular;
    this.CLI_Departamento = data.CLI_Departamento || null;
    this.CLI_Municipio = data.CLI_Municipio || null;
    this.CLI_Colonia = data.CLI_Colonia || null;
    this.CLI_Numero_Calle = data.CLI_Numero_Calle || null;
    this.CLI_Numero_Casa = data.CLI_Numero_Casa || null;
  }
}