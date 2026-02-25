import { getConnection } from "../config/database.js";
import oracledb from "oracledb";

export async function FindAll() {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT * FROM GRA_VENTA`,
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
      `SELECT * FROM GRA_VENTA WHERE VEN_Venta = :id`,
      { id }
    );
    return result.rows[0];
  } finally {
    await conn.close();
  }
}

export async function FindVentaWithDetalle(id) {
  const conn = await getConnection();

  const result = await conn.execute(
    `SELECT 
       v.VEN_VENTA,
       v.CLI_CLIENTE,
       v.USU_USUARIO,
       v.VEN_FECHA,
       v.VEN_TOTAL,
       v.TIP_TIPO_PAGO,
       dv.DVE_PRODUCTO,
       p.PRO_NAME,
       p.PRO_PRECIO,
       dv.DVE_CANTIDAD,
       dv.DVE_SUBTOTAL
     FROM GRA_VENTA v
     JOIN GRA_DETALLE_VENTA dv ON v.VEN_VENTA = dv.VEN_VENTA
     JOIN GRA_PRODUCTO p ON dv.DVE_PRODUCTO = p.PRO_PRODUCTO
     WHERE v.VEN_VENTA = :id`,
    { id }
  );

  await conn.close();
  return result.rows;
}

export async function CreateVentaCompleta(data) {
  if (!data.detalles || data.detalles.length === 0)
    throw new Error("La venta debe tener al menos un detalle");

  const conn = await getConnection();

  try {
    await conn.execute("BEGIN"); // Inicia transacción

    // 1️⃣ Insertar venta con total 0 y capturar ID autogenerado
    const ventaResult = await conn.execute(
      `INSERT INTO GRA_VENTA
         (CLI_Cliente, USU_Usuario, VEN_Fecha, VEN_Total, TIP_Tipo_Pago)
       VALUES
         (:cliente, :usuario, TO_DATE(:fecha,'YYYY-MM-DD'), 0, :tipo_pago)
       RETURNING VEN_Venta INTO :id`,
      {
        cliente: data.CLI_Cliente,
        usuario: data.USU_Usuario,
        fecha: data.VEN_Fecha,
        tipo_pago: data.TIP_Tipo_Pago,
        id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    const ventaId = ventaResult.outBinds.id[0];
    let total = 0;

    // 2️⃣ Insertar detalles de la venta
    for (const item of data.detalles) {
      // Obtener precio del producto
      const productoResult = await conn.execute(
        `SELECT PRO_PRECIO FROM GRA_PRODUCTO WHERE PRO_Producto = :id`,
        { id: item.DVE_Producto },
        { outFormat: oracledb.OUT_FORMAT_OBJECT }
      );

      if (!productoResult.rows.length)
        throw new Error(`Producto ${item.DVE_Producto} no encontrado`);

      const precio = productoResult.rows[0].PRO_PRECIO;
      const subtotal = precio * item.DVE_Cantidad;
      total += subtotal;

      // Insertar detalle de venta
      await conn.execute(
        `INSERT INTO GRA_DETALLE_VENTA_PRODUCTO
           (VEN_VENTA, PRO_PRODUCTO, DVE_CANTIDAD, DVE_PRECIO_UNITARIO, DVE_SUBTOTAL)
         VALUES
           (:venta, :producto, :cantidad, :precio, :subtotal)`,
        {
          venta: ventaId,
          producto: item.DVE_Producto,
          cantidad: item.DVE_Cantidad,
          precio,
          subtotal
        }
      );
    }

    // 3️⃣ Actualizar total de la venta
    await conn.execute(
      `UPDATE GRA_VENTA SET VEN_Total = :total WHERE VEN_Venta = :id`,
      { total, id: ventaId }
    );

    await conn.commit(); // Confirmar transacción

    return {
      message: "Venta creada correctamente",
      ventaId,
      total
    };

  } catch (error) {
    await conn.rollback(); // Deshacer en caso de error
    throw error;
  } finally {
    await conn.close();
  }
}

export async function Update(id, venta) {
  const conn = await getConnection();
  try {
    const sets = [];
    const binds = { id };

    for (const key in venta) {
      if (venta[key] !== null) {
        if (key === "VEN_Fecha") {
          sets.push(`VEN_Fecha = TO_DATE(:VEN_Fecha, 'YYYY-MM-DD')`);
        } else {
          sets.push(`${key} = :${key}`);
        }
        binds[key] = venta[key];
      }
    }

    if (sets.length === 0)
      return { message: "Nada que actualizar" };

    const sql = `UPDATE GRA_VENTA SET ${sets.join(", ")} WHERE VEN_Venta = :id`;

    const result = await conn.execute(sql, binds, { autoCommit: true });

    if (result.rowsAffected === 0)
      return { message: "Venta no encontrada" };

    return { message: "Venta actualizada correctamente" };

  } finally {
    await conn.close();
  }
}

export async function Delete(id) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `DELETE FROM GRA_VENTA WHERE VEN_Venta = :id`,
      { id },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0)
      return { message: "Venta no encontrada" };

    return { message: "Venta eliminada correctamente" };

  } finally {
    await conn.close();
  }
}