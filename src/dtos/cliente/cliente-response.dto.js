export function toClienteResponseDTO(row) {
  return {
    CLI_Cliente: row[0],
    CLI_Primer_Nombre: row[1],
    CLI_Segundo_Nombre: row[2],
    CLI_Primer_Apellido: row[3],
    CLI_Segundo_Apellido: row[4],
    CLI_NIT: row[5],
    CLI_Correo_Electronico: row[6],
    CLI_Telefono_Celular: row[7],
    CLI_Departamento: row[8],
    CLI_Municipio: row[9],
    CLI_Colonia: row[10],
    CLI_Numero_Calle: row[11],
    CLI_Numero_Casa: row[12]
  }
}