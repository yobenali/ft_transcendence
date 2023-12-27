-- CreateEnum
CREATE TYPE "ReqStatus" AS ENUM ('ACCEPTED', 'PENDING', 'REFUSED');

-- CreateTable
CREATE TABLE "FriendReq" (
    "id" SERIAL NOT NULL,
    "status" "ReqStatus" NOT NULL DEFAULT 'PENDING',
    "sendID" INTEGER NOT NULL,
    "receiveID" INTEGER NOT NULL,

    CONSTRAINT "FriendReq_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FriendReq_sendID_key" ON "FriendReq"("sendID");

-- CreateIndex
CREATE UNIQUE INDEX "FriendReq_receiveID_key" ON "FriendReq"("receiveID");

-- AddForeignKey
ALTER TABLE "FriendReq" ADD CONSTRAINT "FriendReq_sendID_fkey" FOREIGN KEY ("sendID") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FriendReq" ADD CONSTRAINT "FriendReq_receiveID_fkey" FOREIGN KEY ("receiveID") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
