-- AlterTable
ALTER TABLE "public"."GymPackage" ADD COLUMN     "brandId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."GymPackage" ADD CONSTRAINT "GymPackage_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "public"."Brand"("id") ON DELETE SET NULL ON UPDATE CASCADE;
