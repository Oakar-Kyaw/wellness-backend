-- AlterTable
ALTER TABLE "public"."MembershipAssignment" ADD COLUMN     "brandId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."MembershipAssignment" ADD CONSTRAINT "MembershipAssignment_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "public"."Brand"("id") ON DELETE SET NULL ON UPDATE CASCADE;
