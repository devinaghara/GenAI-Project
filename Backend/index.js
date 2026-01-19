import express from "express";
import cors from "cors";
import config from "./config/index.js";
import aiRoutes from "./Routes/aiRoutes.js";

const app = express();

// Middleware
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

// Routes
app.use("/api", aiRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "Node.js Backend" });
});

// Start server
app.listen(config.port, () => {
  console.log(`Node server running on port ${config.port}`);
});
