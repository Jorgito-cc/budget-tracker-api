import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function updateBudgetNames() {
  try {
    // Obtener todos los presupuestos con nombre "Presupuesto"
    const budgets = await prisma.budget.findMany({
      where: {
        name: "Presupuesto",
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    console.log(`Found ${budgets.length} budgets to update`);

    // Actualizar cada presupuesto con un nombre único
    for (let i = 0; i < budgets.length; i++) {
      const budget = budgets[i];
      const newName = `Presupuesto ${i + 1}`;

      await prisma.budget.update({
        where: { id: budget.id },
        data: { name: newName },
      });

      console.log(`Updated budget ${budget.id} to "${newName}"`);
    }

    console.log("✅ All budget names updated successfully!");
  } catch (error) {
    console.error("Error updating budget names:", error);
  } finally {
    await prisma.$disconnect();
  }
}

updateBudgetNames();
