-- CreateTable
CREATE TABLE "MutedGrp" (
    "grpName" TEXT NOT NULL,
    "muteEnd" TIMESTAMP(3) NOT NULL,
    "mutedID" INTEGER NOT NULL,

    CONSTRAINT "MutedGrp_pkey" PRIMARY KEY ("grpName")
);

-- AddForeignKey
ALTER TABLE "MutedGrp" ADD CONSTRAINT "MutedGrp_mutedID_fkey" FOREIGN KEY ("mutedID") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
