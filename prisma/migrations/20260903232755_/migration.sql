/*
  Warnings:

  - A unique constraint covering the columns `[userId,name]` on the table `budgets` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "budgets" ALTER COLUMN "name" DROP DEFAULT;

-- CreateIndex
CREATE UNIQUE INDEX "budgets_userId_name_key" ON "budgets"("userId", "name");
