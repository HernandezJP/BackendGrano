export function toResponseEmpleadoDTO(row){
    return{
        EMP_Empleado: row[0],
        EMP_Primer_Nombre: row[1],
        EMP_Segundo_Nombre: row[2],
        EMP_Primer_Apellido: row[3],
        EMP_Segundo_Apellido: row[4],
        EMP_DPI: row[5],
        EMP_Correo_Electronico: row[6],
        EMP_Telefono_Celular: row[7],
        EMP_Departamento: row[8],
        EMP_Municipio: row[9],
        EMP_Colonia: row[10],
        EMP_Numero_Calle: row[11],
        EMP_Numero_Casa: row[12]
    };
}