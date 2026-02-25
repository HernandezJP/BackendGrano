export class toUsuarioUpdateDTO {
  constructor(data) {
    this.USU_Nombre = data.USU_Nombre ?? null;
    this.USU_Contraseña = data.USU_Contraseña ?? null;
    this.EMP_Empleado = data.EMP_Empleado ?? null;
    this.ROL_Rol = data.ROL_Rol ?? null;
  }
}

