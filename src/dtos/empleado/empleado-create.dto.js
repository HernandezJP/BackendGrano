export class toCreateEmpleadoDTO {
  constructor(data) {

    if (!data.EMP_Primer_Nombre) {
      throw new Error("El primer nombre es obligatorio");
    }

    if (!data.EMP_Primer_Apellido) {
      throw new Error("El primer apellido es obligatorio");
    }

    if (!data.EMP_DPI) {
      throw new Error("El número de identificación es obligatorio");
    }

    if (!data.EMP_Correo_Electronico) {
      throw new Error("El correo es obligatorio");
    }

    this.EMP_Primer_Nombre = data.EMP_Primer_Nombre;
    this.EMP_Segundo_Nombre = data.EMP_Segundo_Nombre || null;
    this.EMP_Primer_Apellido = data.EMP_Primer_Apellido;
    this.EMP_Segundo_Apellido = data.EMP_Segundo_Apellido || null;
    this.EMP_DPI = data.EMP_DPI;
    this.EMP_Correo_Electronico = data.EMP_Correo_Electronico;
    this.EMP_Telefono_Celular = data.EMP_Telefono_Celular || null;
    this.EMP_Departamento = data.EMP_Departamento || null;
    this.EMP_Municipio = data.EMP_Municipio || null;
    this.EMP_Colonia = data.EMP_Colonia || null;
    this.EMP_Numero_Calle = data.EMP_Numero_Calle || null;
    this.EMP_Numero_Casa = data.EMP_Numero_Casa || null;
  }
}