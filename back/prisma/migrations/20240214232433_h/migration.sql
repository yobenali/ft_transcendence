-- AlterEnum
ALTER TYPE "MsgType" ADD VALUE 'PROTECTED';

-- DropForeignKey
ALTER TABLE "MutedGrp" DROP CONSTRAINT "MutedGrp_mutedID_fkey";

-- AddForeignKey
ALTER TABLE "MutedGrp" ADD CONSTRAINT "MutedGrp_mutedID_fkey" FOREIGN KEY ("mutedID") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
