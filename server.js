import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import dotenv from "dotenv";
import { securityHeaders } from "./src/middleware/security.js";

import taskRouter from "./src/routes/taskRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(securityHeaders);
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to TaskFlow API" });
});

app.use("/api/tasks", taskRouter);

app.listen(PORT, () => {
  console.log(`TaskFlow API running on port ${PORT}`);
});
