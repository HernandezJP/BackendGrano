import { getConnection } from '../config/database.js';

export async function FindAll() {
    const conn = await getConnection();

    const result = await conn.execute(
        `SELECT TIP_Tipo_Pago, TIP_Nombre FROM GRA_TIPO_PAGO`
    )

    await conn.close();
    return result.rows;
    
}

export async function FindById(id){
    const conn = await getConnection();

    const result = await conn.execute(
        `SELECT TIP_Tipo_Pago, TIP_Nombre 
        FROM GRA_TIPO_PAGO
        WHERE TIP_Tipo_Pago = :id`,
        {id}   
    );

    await conn.close();
    return result.rows[0];
}

export async function Create(nombre){
    const conn = await getConnection();

    await conn.execute(
        `INSERT INTO GRA_TIPO_PAGO (TIP_Nombre)
        VALUES (:nombre)`,
        {nombre },
        { autoCommit: true }
    )

    await conn.close();
}

export async function UpdateById(id, nombre){
    const conn = await getConnection();

    await conn.execute(
        `UPDATE GRAN_TIPO_PAGO
        SET TIP_Nombre = :nombre
        WHERE TIP_Tipo_Pago = :id`,
        { nombre, id },
        { autoCommit: true }
    );

  await conn.close();
}

export async function DeleteById(id){
    const conn = await getConnection();

    await conn.execute(
        `DELETE FROM GRAN_TIPO_PAGO
        WHERE TIP_Tipo_Pago = :id`,
        { id },
        { autoCommit: true } 
    )
}