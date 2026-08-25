// backend/src/config/db.js
const sql = require('mssql');
require('dotenv').config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,       // ej: 'localhost' o 'localhost\\SQLEXPRESS'
  database: process.env.DB_DATABASE,   // 'CasaConecta'
  options: {
    encrypt: false,                    // true si usas Azure SQL
    trustServerCertificate: true,      // necesario para desarrollo local
  },
};

let pool;

async function getPool() {
  if (pool) return pool;
  try {
    pool = await sql.connect(config);
    console.log('✅ Conectado a SQL Server - Base de datos:', config.database);
    return pool;
  } catch (err) {
    console.error('❌ Error al conectar a SQL Server:', err.message);
    throw err;
  }
}

module.exports = { sql, getPool };
