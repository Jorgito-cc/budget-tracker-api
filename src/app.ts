import express, { Application } from "express";
import cors from "cors";
import authRoutes from "./infrastructure/http/routes/auth.routes";
import budgetRoutes from "./infrastructure/http/routes/budget.routes";
import categoryRoutes from "./infrastructure/http/routes/category.routes";
import expenseRoutes from "./infrastructure/http/routes/expense.routes";
import { errorHandler } from "./infrastructure/http/middlewares/errorHandler";
import { setupSwagger } from "./infrastructure/http/swagger";

export const createApp = (): Application => {
  const app = express();

  // Middlewares
  app.use(
    cors({
      origin:
        process.env.ALLOWED_ORIGINS?.split(",") || "http://localhost:5173",
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Swagger Documentation
  setupSwagger(app);

  // Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/budgets", budgetRoutes);
  app.use("/api/categories", categoryRoutes);
  app.use("/api/expenses", expenseRoutes);

  // Health check
  app.get("/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date().toISOString() });
  });

  // Error handler (debe ir al final)
  app.use(errorHandler);

  return app;
};
