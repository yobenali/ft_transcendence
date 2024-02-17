/*
  Warnings:

  - You are about to drop the column `WinnerID` on the `Match` table. All the data in the column will be lost.

*/
-- AlterTable
CREATE SEQUENCE match_gameid_seq;
ALTER TABLE "Match" DROP COLUMN "WinnerID",
ALTER COLUMN "gameID" SET DEFAULT nextval('match_gameid_seq');
ALTER SEQUENCE match_gameid_seq OWNED BY "Match"."gameID";
