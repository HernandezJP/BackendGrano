import { getConnection } from "./config/database.js";
import oracledb from "oracledb";

async function test() {
  try {
    const connection = await getConnection();

    const result = await connection.execute(
      "SELECT * FROM GRA_USUARIO",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    console.log("📌 Datos:", result.rows);

    await connection.close();
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

test();
