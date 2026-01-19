import dotenv from "dotenv";
dotenv.config();

const config = {
    port: process.env.PORT || 5000,
    aiServiceUrl: process.env.PYTHON_AI_URL?.replace("/generate", "") || "http://localhost:8000",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
};

export default config;
