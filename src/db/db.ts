import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

// Aiven: isi DB_CA dengan isi file ca.pem. Lokal (Laragon): kosongkan.
function getSsl() {
    if (process.env.DB_CA) {
        return { ca: process.env.DB_CA.replace(/\\n/g, "\n") };
    }
    if (process.env.DB_SSL === "true") {
        return { minVersion: "TLSv1.2" as const, rejectUnauthorized: true };
    }
    return undefined;
}

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: getSsl(),
    connectionLimit: 5,
    enableKeepAlive: true,
    timezone: "+07:00",
});

// setiap koneksi baru memakai zona waktu WIB
pool.on("connection", (connection) => {
    connection.query("SET time_zone = '+07:00'");
});

export const db = drizzle({ client: pool });