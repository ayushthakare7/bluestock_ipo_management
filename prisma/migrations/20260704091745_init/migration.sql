-- CreateEnum
CREATE TYPE "Exchange" AS ENUM ('NSE', 'BSE', 'BOTH');

-- CreateEnum
CREATE TYPE "IPOStatus" AS ENUM ('UPCOMING', 'OPEN', 'CLOSED', 'LISTED');

-- CreateEnum
CREATE TYPE "IssueType" AS ENUM ('BOOK_BUILT', 'FIXED_PRICE');

-- CreateTable
CREATE TABLE "companies" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "logo" TEXT,
    "description" TEXT,
    "sector" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registrars" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "website" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registrars_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lead_managers" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "website" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lead_managers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ipos" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "registrarId" INTEGER NOT NULL,
    "leadManagerId" INTEGER NOT NULL,
    "priceBandMin" DECIMAL(10,2) NOT NULL,
    "priceBandMax" DECIMAL(10,2) NOT NULL,
    "issueSize" BIGINT NOT NULL,
    "lotSize" INTEGER NOT NULL,
    "issueType" "IssueType" NOT NULL,
    "exchange" "Exchange" NOT NULL,
    "status" "IPOStatus" NOT NULL,
    "openDate" TIMESTAMP(3) NOT NULL,
    "closeDate" TIMESTAMP(3) NOT NULL,
    "listingDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ipos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "companies_name_key" ON "companies"("name");

-- CreateIndex
CREATE UNIQUE INDEX "registrars_name_key" ON "registrars"("name");

-- CreateIndex
CREATE UNIQUE INDEX "registrars_email_key" ON "registrars"("email");

-- CreateIndex
CREATE UNIQUE INDEX "lead_managers_name_key" ON "lead_managers"("name");

-- CreateIndex
CREATE UNIQUE INDEX "lead_managers_email_key" ON "lead_managers"("email");

-- CreateIndex
CREATE INDEX "ipos_companyId_idx" ON "ipos"("companyId");

-- CreateIndex
CREATE INDEX "ipos_registrarId_idx" ON "ipos"("registrarId");

-- CreateIndex
CREATE INDEX "ipos_leadManagerId_idx" ON "ipos"("leadManagerId");

-- CreateIndex
CREATE INDEX "ipos_status_idx" ON "ipos"("status");

-- CreateIndex
CREATE INDEX "ipos_exchange_idx" ON "ipos"("exchange");

-- CreateIndex
CREATE INDEX "ipos_listingDate_idx" ON "ipos"("listingDate");

-- AddForeignKey
ALTER TABLE "ipos" ADD CONSTRAINT "ipos_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ipos" ADD CONSTRAINT "ipos_registrarId_fkey" FOREIGN KEY ("registrarId") REFERENCES "registrars"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ipos" ADD CONSTRAINT "ipos_leadManagerId_fkey" FOREIGN KEY ("leadManagerId") REFERENCES "lead_managers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
