// Database connection manager for FERWAKA REST API
// Supports MySQL2 connection pool with automatic fallback to high-fidelity mock dataset.

const mysql = require("mysql2/promise").default || null;

let pool = null;

async function getDbConnection() {
  if (pool) return pool;

  try {
    if (process.env.MYSQL_HOST) {
      pool = mysql.createPool({
        host: process.env.MYSQL_HOST || "localhost",
        user: process.env.MYSQL_USER || "root",
        password: process.env.MYSQL_PASSWORD || "",
        database: process.env.MYSQL_DATABASE || "ferwaka_db",
        port: parseInt(process.env.MYSQL_PORT || "3306"),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
      console.log("[DB] MySQL connection pool initialized.");
      return pool;
    }
  } catch (err) {
    console.warn("[DB] MySQL connection failed. Running in memory-synced mode.", err.message);
  }
  return null;
}

module.exports = {
  getDbConnection,
};
