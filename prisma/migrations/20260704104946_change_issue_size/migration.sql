/*
  Warnings:

  - You are about to alter the column `issueSize` on the `ipos` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Integer`.

*/
-- AlterTable
ALTER TABLE "ipos" ALTER COLUMN "issueSize" SET DATA TYPE INTEGER;
