import { getConnection } from '../config/database.js';


export async function FindAll() {
  const conn = await getConnection();

  const result = await conn.execute(
    `SELECT ROL_Rol, ROL_Descripcion FROM GRA_ROL`
  );

  await conn.close();
  return result.rows;
}

export async function FindById(id) {
  const conn = await getConnection();

  const result = await conn.execute(
    `SELECT ROL_Rol, ROL_Descripcion
     FROM GRA_ROL
     WHERE ROL_Rol = :id`,
    { id }
  );

  await conn.close();
  return result.rows[0];
}

export async function Create(descripcion) {
  const conn = await getConnection();

  await conn.execute(
    `INSERT INTO GRA_ROL (ROL_Descripcion)
     VALUES (:descripcion)`,
    {descripcion },
    { autoCommit: true }
  );

  await conn.close();
}

export async function UpdateById(id, descripcion) {
  const conn = await getConnection();

  await conn.execute(
    `UPDATE GRA_ROL
     SET ROL_Descripcion = :descripcion
     WHERE ROL_Rol = :id`,
    { descripcion, id },
    { autoCommit: true }
  );

  await conn.close();
}

export async function DeleteById(id) {
  const conn = await getConnection();

  await conn.execute(
    `DELETE FROM GRA_ROL
     WHERE ROL_Rol = :id`,
    { id },
    { autoCommit: true }
  );

  await conn.close();
}
