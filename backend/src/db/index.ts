import {Pool} from "pg";

const connectionString = process.env.NEON_PG_URL;
if(!connectionString) {
    throw new Error("NEON_PG_URL environment variable is not set");
}

export const pool = new Pool({
    connectionString,
    enableChannelBinding: true,
    connectionTimeoutMillis: 10_000, // 10 seconds  
})

pool.on("error", (error) => {
    console.error("Idle PostgreSQL connection failed:", error.message);
});

export async function connectDB(): Promise<void> {
    await pool.query("SELECT 1");
}