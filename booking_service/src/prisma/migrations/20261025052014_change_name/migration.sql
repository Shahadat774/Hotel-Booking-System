/*
  Warnings:

  - The values [comfirmed,cencelled] on the enum `bookingstatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "bookingstatus_new" AS ENUM ('pending', 'confirmed', 'cancelled');
ALTER TABLE "booking" ALTER COLUMN "status" TYPE "bookingstatus_new" USING ("status"::text::"bookingstatus_new");
ALTER TYPE "bookingstatus" RENAME TO "bookingstatus_old";
ALTER TYPE "bookingstatus_new" RENAME TO "bookingstatus";
DROP TYPE "public"."bookingstatus_old";
COMMIT;
