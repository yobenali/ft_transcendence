/*
  Warnings:

  - A unique constraint covering the columns `[sendID,receiveID]` on the table `FriendReq` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "FriendReq_receiveID_key";

-- DropIndex
DROP INDEX "FriendReq_sendID_key";

-- CreateIndex
CREATE UNIQUE INDEX "FriendReq_sendID_receiveID_key" ON "FriendReq"("sendID", "receiveID");
