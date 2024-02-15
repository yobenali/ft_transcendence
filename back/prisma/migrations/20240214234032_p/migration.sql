/*
  Warnings:

  - You are about to drop the column `Score` on the `Match` table. All the data in the column will be lost.
  - You are about to drop the column `duration` on the `Match` table. All the data in the column will be lost.
  - Added the required column `P1score` to the `Match` table without a default value. This is not possible if the table is not empty.
  - Added the required column `P2score` to the `Match` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Match" DROP COLUMN "Score",
DROP COLUMN "duration",
ADD COLUMN     "P1score" INTEGER NOT NULL,
ADD COLUMN     "P2score" INTEGER NOT NULL;
