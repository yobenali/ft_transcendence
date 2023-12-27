/*
  Warnings:

  - You are about to drop the `block` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "block" DROP CONSTRAINT "block_blockedById_fkey";

-- DropForeignKey
ALTER TABLE "block" DROP CONSTRAINT "block_blockedId_fkey";

-- DropTable
DROP TABLE "block";

-- CreateTable
CREATE TABLE "Block" (
    "id" SERIAL NOT NULL,
    "blockedId" INTEGER NOT NULL,
    "blockedById" INTEGER NOT NULL,

    CONSTRAINT "Block_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Block_blockedId_blockedById_key" ON "Block"("blockedId", "blockedById");

-- AddForeignKey
ALTER TABLE "Block" ADD CONSTRAINT "Block_blockedId_fkey" FOREIGN KEY ("blockedId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Block" ADD CONSTRAINT "Block_blockedById_fkey" FOREIGN KEY ("blockedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
