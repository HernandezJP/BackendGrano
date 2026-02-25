import { getConnection } from "../config/database.js";
import oracledb from "oracledb";

export async function FindAll() {
  const conn = await getConnection();

  const result = await conn.execute(
    `SELECT * FROM GRA_PRODUCTO`
  );

  await conn.close();
  return result.rows;
}

export async function FindById(id) {
  const conn = await getConnection();

  const result = await conn.execute(
    `SELECT * FROM GRA_PRODUCTO WHERE PRO_Producto = :id`,
    { id }
  );

  await conn.close();
  return result.rows[0];
}

export async function Create(producto) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `INSERT INTO GRA_PRODUCTO (
        PRO_Name,
        PRO_Precio,
        PRO_Stock
      ) VALUES (
        :name,
        :precio,
        :stock
      )
      RETURNING PRO_Producto INTO :id`,
      {
        name: producto.PRO_Name,
        precio: producto.PRO_Precio,
        stock: producto.PRO_Stock,
        id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      },
      { autoCommit: true }
    );

    return { id: result.outBinds.id[0] };
  } finally {
    await conn.close();
  }
}

export async function Update(id, producto) {
  const conn = await getConnection();
  try {
    const sets = [];
    const binds = { id };

    for (const key in producto) {
      if (producto[key] !== null) {
        sets.push(`${key.toUpperCase()} = :${key}`);
        binds[key] = producto[key];
      }
    }

    if (sets.length === 0) return { message: "Nada que actualizar" };

    const sql = `UPDATE GRA_PRODUCTO SET ${sets.join(", ")} WHERE PRO_Producto = :id`;

    const result = await conn.execute(sql, binds, { autoCommit: true });

    if (result.rowsAffected === 0)
      return { message: "Producto no encontrado" };

    return { message: "Producto actualizado correctamente" };

  } finally {
    await conn.close();
  }
}

export async function Delete(id) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `DELETE FROM GRA_PRODUCTO WHERE PRO_Producto = :id`,
      { id },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0)
      return { message: "Producto no encontrado" };

    return { message: "Producto eliminado correctamente" };

  } finally {
    await conn.close();
  }
}