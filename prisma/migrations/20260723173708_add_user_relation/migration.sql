-- AlterTable
ALTER TABLE "ApiMonitor" ADD COLUMN     "successfulChecks" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "totalChecks" INTEGER NOT NULL DEFAULT 0;
