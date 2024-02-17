/*
  Warnings:

  - You are about to drop the column `isOnline` on the `User` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "State" AS ENUM ('DISCONNECTED', 'ONLINE', 'INGAME');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "isOnline",
ADD COLUMN     "userState" "State" NOT NULL DEFAULT 'DISCONNECTED';
