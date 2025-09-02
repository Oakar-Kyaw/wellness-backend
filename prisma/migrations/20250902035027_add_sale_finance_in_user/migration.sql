-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "public"."Role" ADD VALUE 'SALE';
ALTER TYPE "public"."Role" ADD VALUE 'FINANCE';

-- AlterTable
ALTER TABLE "public"."TrainerProfile" ADD COLUMN     "achievement" TEXT[];

-- CreateTable
CREATE TABLE "public"."SaleProfile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "salary" INTEGER,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "SaleProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FinanceProfile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "responsibility" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "FinanceProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SaleProfile_userId_key" ON "public"."SaleProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "FinanceProfile_userId_key" ON "public"."FinanceProfile"("userId");

-- AddForeignKey
ALTER TABLE "public"."SaleProfile" ADD CONSTRAINT "SaleProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FinanceProfile" ADD CONSTRAINT "FinanceProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
