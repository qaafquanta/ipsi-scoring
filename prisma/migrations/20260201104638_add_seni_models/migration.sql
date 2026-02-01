-- CreateTable
CREATE TABLE "SeniSession" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "participantName" TEXT NOT NULL,
    "juryCount" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ongoing',

    CONSTRAINT "SeniSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SeniScore" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "sessionId" TEXT NOT NULL,
    "juriNumber" INTEGER NOT NULL,
    "currentJurus" INTEGER NOT NULL DEFAULT 1,
    "wrongMovements" TEXT NOT NULL DEFAULT '{}',
    "nilaiA" DOUBLE PRECISION NOT NULL DEFAULT 9.90,
    "nilaiB" DOUBLE PRECISION,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "SeniScore_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SeniScore_sessionId_juriNumber_key" ON "SeniScore"("sessionId", "juriNumber");

-- AddForeignKey
ALTER TABLE "SeniScore" ADD CONSTRAINT "SeniScore_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "SeniSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
