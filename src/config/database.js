import oracledb from 'oracledb';
import * as dotenv from 'dotenv';
import path from 'path';

// Cargar el .env de la raíz del backend
dotenv.config({ path: path.resolve('./.env') });

export async function getConnection() {
  console.log('DB_USER:', process.env.DB_USER);
  console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
  console.log('DB_CONNECT_STRING:', process.env.DB_CONNECT_STRING);

  return await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING  
  });
}
