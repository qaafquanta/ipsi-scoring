-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "redCornerName" TEXT NOT NULL,
    "blueCornerName" TEXT NOT NULL,
    "redPunch" INTEGER NOT NULL DEFAULT 0,
    "redKick" INTEGER NOT NULL DEFAULT 0,
    "bluePunch" INTEGER NOT NULL DEFAULT 0,
    "blueKick" INTEGER NOT NULL DEFAULT 0,
    "redBinaan" INTEGER NOT NULL DEFAULT 0,
    "redTeguran" INTEGER NOT NULL DEFAULT 0,
    "redPeringatan" INTEGER NOT NULL DEFAULT 0,
    "blueBinaan" INTEGER NOT NULL DEFAULT 0,
    "blueTeguran" INTEGER NOT NULL DEFAULT 0,
    "bluePeringatan" INTEGER NOT NULL DEFAULT 0,
    "fallPendingVerification" BOOLEAN NOT NULL DEFAULT false,
    "fallCorner" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ongoing',

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);
