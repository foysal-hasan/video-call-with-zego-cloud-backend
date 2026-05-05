import path from "node:path";

import cors from "cors";
import express from "express";

import { errorHandler } from "./middlewares/error.middleware.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { healthRouter } from "./modules/health/health.routes.js";
import { usersRouter } from "./modules/users/users.routes.js";
import { zegoRouter } from "./modules/zego-cloud/zego.routes.ts";
import callLogRouter from "./modules/call-log/call-log.routes.ts";

export const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.resolve("uploads")));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "API is running",
  });
});

app.use("/api/v1/health", healthRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/zego", zegoRouter);
app.use("/api/v1/call-logs", callLogRouter);

app.use(notFoundHandler);
app.use(errorHandler);
