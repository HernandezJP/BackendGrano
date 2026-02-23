export function toTipoResponse(row){
    return{
        TIP_Tipo_Pago:row[0],
        TIP_Nombre:row[1]
    };
}