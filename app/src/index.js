import express from "express";
import dotenv from "dotenv";
import os from "os";

dotenv.config();
const app = express();
const appConfig = {
  port: process.env.PORT || 3000,
  hostname: os.hostname(),
  env: process.env.NODE_ENV || "development",
};

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Hello, this is a JSON response!",
    hostname: appConfig.hostname,
    environment: appConfig.env,
  });
});

app.get("/health", (req, res) => {
  const healthResponse = {
    status: "Alive",
  };
  res.json(healthResponse);
});

const server = app.listen(appConfig.port, () => {
  console.log(
    `Server is running on http://${appConfig.hostname}:${appConfig.port} in ${appConfig.env} mode`
  );
});

const shutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);

  server.close(() => {
    console.log("HTTP server closed. Pending requests finished.");
    console.log("Shutdown complete. Exiting now.");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("Forcefully shutting down due to timeout");
    process.exit(1);
  }, 10000);
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
