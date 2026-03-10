import { Router } from "express";
import { ExpenseController } from "../controllers/ExpenseController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();
const expenseController = new ExpenseController();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.post("/", (req, res) => expenseController.create(req, res));
router.get("/budget/:budgetId", (req, res) =>
  expenseController.getByBudget(req, res),
);
router.get("/budget/:budgetId/by-category", (req, res) =>
  expenseController.getByCategory(req, res),
);
router.get("/budget/:budgetId/by-period", (req, res) =>
  expenseController.getByPeriod(req, res),
);
router.delete("/:id", (req, res) => expenseController.delete(req, res));

export default router;
