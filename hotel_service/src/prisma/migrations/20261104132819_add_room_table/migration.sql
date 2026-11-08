-- CreateEnum
CREATE TYPE "roomtype" AS ENUM ('single', 'double');

-- CreateTable
CREATE TABLE "Room_category" (
    "id" SERIAL NOT NULL,
    "hotel_id" INTEGER NOT NULL,
    "room_type" "roomtype" NOT NULL,
    "price" INTEGER NOT NULL,
    "createdat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedat" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Room_category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Room" (
    "id" SERIAL NOT NULL,
    "hotel_id" INTEGER NOT NULL,
    "DOA" TIMESTAMP(3) NOT NULL,
    "room_number" INTEGER NOT NULL,
    "room_category_id" INTEGER NOT NULL,
    "booking_id" INTEGER,
    "createdat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedat" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Room_category" ADD CONSTRAINT "Room_category_hotel_id_fkey" FOREIGN KEY ("hotel_id") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_hotel_id_fkey" FOREIGN KEY ("hotel_id") REFERENCES "Hotel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_room_category_id_fkey" FOREIGN KEY ("room_category_id") REFERENCES "Room_category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
