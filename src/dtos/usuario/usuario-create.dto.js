export class toUsuarioCreateDTO {
  constructor(data) {
    if (!data.USU_Nombre) throw new Error("El nombre de usuario es obligatorio");
    if (!data.USU_Contraseña) throw new Error("La contraseña es obligatoria");
    if (!data.EMP_Empleado) throw new Error("El empleado es obligatorio");
    if (!data.ROL_Rol) throw new Error("El rol es obligatorio");

    this.USU_Nombre = data.USU_Nombre;
    this.USU_Contraseña = data.USU_Contraseña;
    this.EMP_Empleado = data.EMP_Empleado;
    this.ROL_Rol = data.ROL_Rol;
  }
}