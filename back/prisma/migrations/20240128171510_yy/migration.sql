-- DropIndex
DROP INDEX "MutedGrp_grpName_mutedID_key";

-- AlterTable
ALTER TABLE "MutedGrp" ADD CONSTRAINT "MutedGrp_pkey" PRIMARY KEY ("grpName", "mutedID");
