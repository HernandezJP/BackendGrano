import { getConnection } from "../config/database.js";
import oracledb from "oracledb";

export async function FindAll() {
  const conn = await getConnection();

    const result = await conn.execute(
        `SELECT * FROM GRA_CLIENTE `
    );

    await conn.close();
    return result.rows;
}

export async function FindById(id) {
  const conn = await getConnection();

  const result = await conn.execute(
        `SELECT * FROM GRA_CLIENTE WHERE CLI_Cliente = :id`,
         {id}
    );

    await conn.close();
    return result.rows[0];
}

export async function Create(cliente) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `INSERT INTO GRA_CLIENTE (
        CLI_PRIMER_NOMBRE, CLI_SEGUNDO_NOMBRE,
        CLI_PRIMER_APELLIDO, CLI_SEGUNDO_APELLIDO,
        CLI_NIT, CLI_CORREO_ELECTRONICO, CLI_TELEFONO_CELULAR,
        CLI_DEPARTAMENTO, CLI_MUNICIPIO, CLI_COLONIA,
        CLI_NUMERO_CALLE, CLI_NUMERO_CASA
      ) VALUES (
        :primer_nombre, :segundo_nombre,
        :primer_apellido, :segundo_apellido,
        :nit, :correo, :telefono,
        :departamento, :municipio, :colonia,
        :numero_calle, :numero_casa
      )
      RETURNING CLI_Cliente INTO :id`,
      {
        primer_nombre: cliente.CLI_Primer_Nombre,
        segundo_nombre: cliente.CLI_Segundo_Nombre,
        primer_apellido: cliente.CLI_Primer_Apellido,
        segundo_apellido: cliente.CLI_Segundo_Apellido,
        nit: cliente.CLI_NIT,
        correo: cliente.CLI_Correo_Electronico,
        telefono: cliente.CLI_Telefono_Celular,
        departamento: cliente.CLI_Departamento,
        municipio: cliente.CLI_Municipio,
        colonia: cliente.CLI_Colonia,
        numero_calle: cliente.CLI_Numero_Calle,
        numero_casa: cliente.CLI_Numero_Casa,
        id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      },
      { autoCommit: true }
    );
    return { id: result.outBinds.id[0] };
  } finally {
    await conn.close();
  }
}

export async function Update(id, cliente) {
  const conn = await getConnection();
  try {
    // Creamos solo los campos que no sean null
    const sets = [];
    const binds = { id };
    for (const key in cliente) {
      if (cliente[key] !== null) {
        sets.push(`${key.toUpperCase()} = :${key}`);
        binds[key] = cliente[key];
      }
    }
    if (sets.length === 0) return { message: "Nada que actualizar" };

    const sql = `UPDATE GRA_CLIENTE SET ${sets.join(", ")} WHERE CLI_Cliente = :id`;
    const result = await conn.execute(sql, binds, { autoCommit: true });
    if (result.rowsAffected === 0) return { message: "Cliente no encontrado" };
    return { message: "Cliente actualizado correctamente" };
  } finally {
    await conn.close();
  }
}

export async function Delete(id) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `DELETE FROM GRA_CLIENTE WHERE CLI_Cliente = :id`,
      { id },
      { autoCommit: true }
    );
    if (result.rowsAffected === 0) return { message: "Cliente no encontrado" };
    return { message: "Cliente eliminado correctamente" };
  } finally {
    await conn.close();
  }
}