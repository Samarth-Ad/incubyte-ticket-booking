import "dotenv/config" ;
import app from "./app.js";
import { connectDB } from "./db/index.js";

const PORT = process.env.PORT || 8000;

async function startServer(): Promise<void> {
    await connectDB();
    console.log("Connected to the database successfully");

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Failed to start the server:", message);
    process.exitCode = 1;
})