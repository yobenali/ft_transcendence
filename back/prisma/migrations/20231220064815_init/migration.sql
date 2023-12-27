/*
  Warnings:

  - A unique constraint covering the columns `[sendID]` on the table `FriendReq` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[receiveID]` on the table `FriendReq` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "FriendReq_sendID_receiveID_key";

-- CreateIndex
CREATE UNIQUE INDEX "FriendReq_sendID_key" ON "FriendReq"("sendID");

-- CreateIndex
CREATE UNIQUE INDEX "FriendReq_receiveID_key" ON "FriendReq"("receiveID");
