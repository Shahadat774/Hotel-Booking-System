/*
  Warnings:

  - You are about to drop the column `hotel_id` on the `Room` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[room_category_id,room_number,DOA]` on the table `Room` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[hotel_id,room_type]` on the table `Room_category` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `totalrooms` to the `Room_category` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Room" DROP CONSTRAINT "Room_hotel_id_fkey";

-- DropForeignKey
ALTER TABLE "Room" DROP CONSTRAINT "Room_room_category_id_fkey";

-- DropForeignKey
ALTER TABLE "Room_category" DROP CONSTRAINT "Room_category_hotel_id_fkey";

-- AlterTable
ALTER TABLE "Hotel" ALTER COLUMN "rating" SET DEFAULT 0,
ALTER COLUMN "ratingCount" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "Room" DROP COLUMN "hotel_id",
ALTER COLUMN "DOA" SET DATA TYPE DATE;

-- AlterTable
ALTER TABLE "Room_category" ADD COLUMN     "totalrooms" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Room_room_category_id_room_number_DOA_key" ON "Room"("room_category_id", "room_number", "DOA");

-- CreateIndex
CREATE UNIQUE INDEX "Room_category_hotel_id_room_type_key" ON "Room_category"("hotel_id", "room_type");

-- AddForeignKey
ALTER TABLE "Room_category" ADD CONSTRAINT "Room_category_hotel_id_fkey" FOREIGN KEY ("hotel_id") REFERENCES "Hotel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_room_category_id_fkey" FOREIGN KEY ("room_category_id") REFERENCES "Room_category"("id") ON DELETE CASCADE ON UPDATE CASCADE;
