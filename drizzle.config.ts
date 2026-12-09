import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const ca = process.env.DB_CA?.replace(/\\n/g, "\n");

export default defineConfig({
    dialect: "mysql",
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    dbCredentials: {
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER!,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME!,
        ssl: ca
            ? { ca }
            : process.env.DB_SSL === "true"
            ? { rejectUnauthorized: true }
            : undefined,
    },
});