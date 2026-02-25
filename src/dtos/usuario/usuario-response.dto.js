export function toUsuarioResponseDTO(row) {
  return {
    USU_Usuario: row[0],
    USU_Nombre: row[1],
    USU_Contraseña: row[2],
    EMP_Empleado: row[3],
    ROL_Rol: row[4]
  };
}