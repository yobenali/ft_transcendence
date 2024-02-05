/*
  Warnings:

  - The primary key for the `MutedGrp` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[grpName,mutedID]` on the table `MutedGrp` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "MutedGrp" DROP CONSTRAINT "MutedGrp_pkey",
ALTER COLUMN "muteEnd" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "MutedGrp_grpName_mutedID_key" ON "MutedGrp"("grpName", "mutedID");
