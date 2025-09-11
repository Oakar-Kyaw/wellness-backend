-- AlterEnum
ALTER TYPE "public"."Role" ADD VALUE 'SUPERADMIN';

-- DropForeignKey
ALTER TABLE "public"."MembershipAssignment" DROP CONSTRAINT "MembershipAssignment_packageId_fkey";

-- AlterTable
ALTER TABLE "public"."MembershipAssignment" ALTER COLUMN "packageId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "public"."_brandlistformember" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_brandlistformember_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "public"."_branchlistformember" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_branchlistformember_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_brandlistformember_B_index" ON "public"."_brandlistformember"("B");

-- CreateIndex
CREATE INDEX "_branchlistformember_B_index" ON "public"."_branchlistformember"("B");

-- AddForeignKey
ALTER TABLE "public"."MembershipAssignment" ADD CONSTRAINT "MembershipAssignment_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "public"."GymPackage"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_brandlistformember" ADD CONSTRAINT "_brandlistformember_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Brand"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_brandlistformember" ADD CONSTRAINT "_brandlistformember_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_branchlistformember" ADD CONSTRAINT "_branchlistformember_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Branch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_branchlistformember" ADD CONSTRAINT "_branchlistformember_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
