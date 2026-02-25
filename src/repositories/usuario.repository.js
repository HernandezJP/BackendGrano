import { getConnection } from "../config/database.js";
import oracledb from "oracledb";

export async function FindAll() {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT * FROM GRA_USUARIO`,
    );
    return result.rows;
  } finally {
    await conn.close();
  }
}

export async function FindById(id) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT * FROM GRA_USUARIO 
      WHERE USU_Usuario = :id`,
      { id },
    );
    return result.rows[0];
  } finally {
    await conn.close();
  }
}

export async function Create(usuario) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `INSERT INTO GRA_USUARIO
       (USU_Nombre, USU_Contraseña, EMP_Empleado, ROL_Rol)
       VALUES
       (:nombre, :contraseña, :empleado, :rol)
       RETURNING USU_Usuario INTO :id`,
      {
        nombre: usuario.USU_Nombre,
        contraseña: usuario.USU_Contraseña,
        empleado: usuario.EMP_Empleado,
        rol: usuario.ROL_Rol,
        id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      },
      { autoCommit: true }
    );

    return { id: result.outBinds.id[0] };
  } finally {
    await conn.close();
  }
}

export async function Update(id, usuario) {
  const conn = await getConnection();
  try {
    const sets = [];
    const binds = { id };

    for (const key in usuario) {
      if (usuario[key] !== null) {
        sets.push(`${key} = :${key}`);
        binds[key] = usuario[key];
      }
    }

    if (sets.length === 0)
      return { message: "Nada que actualizar" };

    const sql = `UPDATE GRA_USUARIO SET ${sets.join(", ")} WHERE USU_Usuario = :id`;

    const result = await conn.execute(sql, binds, { autoCommit: true });

    if (result.rowsAffected === 0)
      return { message: "Usuario no encontrado" };

    return { message: "Usuario actualizado correctamente" };

  } finally {
    await conn.close();
  }
}

export async function Delete(id) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `DELETE FROM GRA_USUARIO WHERE USU_Usuario = :id`,
      { id },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0)
      return { message: "Usuario no encontrado" };

    return { message: "Usuario eliminado correctamente" };

  } finally {
    await conn.close();
  }
}