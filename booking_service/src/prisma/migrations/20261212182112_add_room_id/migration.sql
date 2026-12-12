/*
  Warnings:

  - You are about to drop the column `hotelid` on the `booking` table. All the data in the column will be lost.
  - Added the required column `roomid` to the `booking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "booking" DROP COLUMN "hotelid",
ADD COLUMN     "roomid" INTEGER NOT NULL;
