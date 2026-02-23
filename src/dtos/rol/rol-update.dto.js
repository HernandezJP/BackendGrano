export function toUpdateRolDTO(data) {
  return {
    descripcion: data.descripcion || null
  };
}
