import "server-only";
import mysql from "mysql2/promise";

// Membuat kumpulan koneksi MySQL agar aplikasi dapat menjalankan query database.
function buatPool() {
  return mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "db_buku",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

// Memakai ulang pool saat pengembangan agar hot reload tidak membuat koneksi berlebihan.
const globalForMysql = globalThis;
export const pool = globalForMysql.mysqlPoolKatalogBuku ?? buatPool();

if (process.env.NODE_ENV !== "production") {
  globalForMysql.mysqlPoolKatalogBuku = pool;
}
