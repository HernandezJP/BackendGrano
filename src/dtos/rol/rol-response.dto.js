export function toRolResponse(row) {
  return {
    Rol_Rol: row[0],
    Rol_Descripcion: row[1]
  };
}
