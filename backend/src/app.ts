// import express from "express";
// import cors from "cors";
// import cookieParser from "cookie-parser";

// const app = express();

// app.use(cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true
// }));

// app.use(express.json({
//     limit: "16kb"
// }));

// app.use(express.urlencoded({
//     extended: true,
//     limit: "16kb",
// }));

// app.use(cookieParser());


import express from "express";

const app = express();

app.get("/health", (_req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Server is healthy",
    });
});

export default app;
