import { Router } from "express";
import { BudgetController } from "../controllers/BudgetController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();
const budgetController = new BudgetController();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.post("/", (req, res) => budgetController.create(req, res));
router.get("/", (req, res) => budgetController.getAll(req, res));
router.get("/active", (req, res) => budgetController.getAllActive(req, res));
router.get("/:id/summary", (req, res) => budgetController.getSummary(req, res));
router.put("/:id", (req, res) => budgetController.update(req, res));
router.delete("/:id", (req, res) => budgetController.delete(req, res));

export default router;
