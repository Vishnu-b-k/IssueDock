import express from "express";
import cors from "cors";
import issueRoutes from "./modules/issues/issue.routes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IssueDock API is running"
  });
});

app.use("/api/v1/issues", issueRoutes);
app.use(errorHandler);

export default app;
