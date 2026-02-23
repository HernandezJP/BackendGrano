import { getConnection } from '../config/database.js';
import oracledb from "oracledb";

export async function FindAll() {
    const conn = await getConnection();

    const result = await conn.execute(
        `SELECT * FROM GRA_EMPLEADO `
    );

    await conn.close();
    return result.rows;
}

export async function FindById(id){
    const conn = await getConnection();

    const result = await conn.execute(
        `SELECT * FROM GRA_EMPLEADO
         WHERE EMP_Empleado = :id`,
         {id}
    );

    await conn.close();
    return result.rows[0];
}

export async function Create(empleado) {
  const connection = await getConnection();

  try {
    const result = await connection.execute(
      `INSERT INTO GRA_EMPLEADO (
        EMP_PRIMER_NOMBRE,
        EMP_SEGUNDO_NOMBRE,
        EMP_PRIMER_APELLIDO,
        EMP_SEGUNDO_APELLIDO,
        EMP_DPI,
        EMP_CORREO_ELECTRONICO,
        EMP_TELEFONO_CELULAR,
        EMP_DEPARTAMENTO,
        EMP_MUNICIPIO,
        EMP_COLONIA,
        EMP_NUMERO_CALLE,
        EMP_NUMERO_CASA
      ) VALUES (
        :primer_nombre,
        :segundo_nombre,
        :primer_apellido,
        :segundo_apellido,
        :dpi,
        :correo,
        :telefono,
        :departamento,
        :municipio,
        :colonia,
        :numero_calle,
        :numero_casa
      )
      RETURNING EMP_EMPLEADO INTO :id`,
      {
        primer_nombre: empleado.EMP_Primer_Nombre,
        segundo_nombre: empleado.EMP_Segundo_Nombre,
        primer_apellido: empleado.EMP_Primer_Apellido,
        segundo_apellido: empleado.EMP_Segundo_Apellido,
        dpi: empleado.EMP_DPI,
        correo: empleado.EMP_Correo_Electronico,
        telefono: empleado.EMP_Telefono_Celular,
        departamento: empleado.EMP_Departamento,
        municipio: empleado.EMP_Municipio,
        colonia: empleado.EMP_Colonia,
        numero_calle: empleado.EMP_Numero_Calle,
        numero_casa: empleado.EMP_Numero_Casa,

        id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }

      },
      { autoCommit: true }
    );

    return {
      message: "Empleado creado correctamente",
      id: result.outBinds.id[0]
    };

  } catch (error) {
    throw error;
  } finally {
    await connection.close();
  }
}

export async function Update(id, empleado) {

  const connection = await getConnection();

  try {

    let fields = [];
    let binds = { id };

    if (empleado.EMP_Primer_Nombre !== undefined) {
      fields.push("EMP_PRIMER_NOMBRE = :primer_nombre");
      binds.primer_nombre = empleado.EMP_Primer_Nombre;
    }

    if (empleado.EMP_Segundo_Nombre !== undefined) {
      fields.push("EMP_SEGUNDO_NOMBRE = :segundo_nombre");
      binds.segundo_nombre = empleado.EMP_Segundo_Nombre;
    }

    if (empleado.EMP_Primer_Nombre !== undefined) {
      fields.push("EMP_PRIMER_APELLIDO = :primer_apellido");
      binds.primer_apellido = empleado.EMP_Primer_Apellido;
    }

    if (empleado.EMP_Segundo_Nombre !== undefined) {
      fields.push("EMP_SEGUNDO_APELLIDO = :segundo_apellido");
      binds.segundo_apellido = empleado.EMP_Segundo_Apellido;
    }

    if (empleado.EMP_Correo_Electronico !== undefined) {
      fields.push("EMP_CORREO_ELECTRONICO = :correo");
      binds.correo = empleado.EMP_Correo_Electronico;
    }

    if (empleado.EMP_Telefono_Celular !== undefined) {
      fields.push("EMP_Telefono_Celular = :telefono_celular");
      binds.telefono_celular = empleado.EMP_Telefono_Celular;
    }

    if (empleado.EMP_Departamento !== undefined) {
      fields.push("EMP_Departamento = :departamento");
      binds.departamento = empleado.EMP_Departamento ;
    }

    if (empleado.EMP_Municipio !== undefined) {
      fields.push("EMP_Municipio = :municipio");
      binds.municipio = empleado.EMP_Municipio;
    }

    if (empleado.EMP_Colonia !== undefined) {
      fields.push("EMP_Colonia = :colonia");
      binds.colonia = empleado.EMP_Colonia;
    }

    if (empleado.EMP_Numero_Calle !== undefined) {
      fields.push("EMP_Numero_Calle = :numero_calle");
      binds.numero_calle = empleado.EMP_Numero_Calle;
    }

    if (empleado.EMP_Numero_Casa !== undefined) {
      fields.push("EMP_Numero_Casa = :numero_casa");
      binds.numero_casa = empleado.EMP_Numero_Casa;
    }

  
    if (fields.length === 0) {
      throw new Error("No hay campos para actualizar");
    }

    const query = `
      UPDATE GRAN_EMPLEADO
      SET ${fields.join(", ")}
      WHERE EMP_EMPLEADO = :id
    `;

    const result = await connection.execute(query, binds, { autoCommit: true });

    if (result.rowsAffected === 0) {
      return { message: "Empleado no encontrado" };
    }

    return { message: "Empleado actualizado correctamente" };

  } catch (error) {
    throw error;
  } finally {
    await connection.close();
  }
} 

export async function Delete(id) {
  const connection = await getConnection();

  try {
    const result = await connection.execute(
      `DELETE FROM GRAN_EMPLEADO
       WHERE EMP_EMPLEADO = :id`,
      { id: id },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return { message: "Empleado no encontrado" };
    }

    return { message: "Empleado eliminado correctamente" };

  } catch (error) {
    throw error;
  } finally {
    await connection.close();
  }
}