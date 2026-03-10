import dotenv from "dotenv";
import { createApp } from "./app";
import { prisma } from "./infrastructure/database/prisma/client";

// Cargar variables de entorno
dotenv.config();

const PORT = process.env.PORT || 3000;

const app = createApp();

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});

// Manejo de errores no capturados
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  server.close(() => {
    prisma.$disconnect();
    process.exit(1);
  });
});

process.on("SIGINT", () => {
  console.log("\n👋 Shutting down gracefully...");
  server.close(() => {
    prisma.$disconnect();
    process.exit(0);
  });
});
