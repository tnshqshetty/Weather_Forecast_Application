import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import weatherRoutes from "./routes/weatherRoutes.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS."));
    },
    credentials: false
  })
);
app.use(express.json({ limit: "16kb" }));
app.use(rateLimiter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "weather-api" });
});

app.use("/api/weather", weatherRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Weather API listening on port ${env.port}`);
});
