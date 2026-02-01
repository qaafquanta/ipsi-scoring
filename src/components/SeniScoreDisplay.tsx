"use client";

import { cn } from "@/lib/utils";
import type { SeniScore } from "@/hooks/useSeniRealtime";

interface SeniScoreCardProps {
  juriNumber: number;
  nilaiA: number;
  nilaiB?: number | null;
  isCompleted?: boolean;
  variant?: "compact" | "display";
}

export function SeniScoreCard({
  juriNumber,
  nilaiA,
  nilaiB,
  isCompleted,
  variant = "display",
}: SeniScoreCardProps) {
  const total = nilaiB !== null && nilaiB !== undefined 
    ? Number((nilaiA + nilaiB).toFixed(2)) 
    : null;

  if (variant === "compact") {
    return (
      <div className="bg-gray-800 rounded-lg p-3 text-center">
        <p className="text-gray-400 text-xs mb-1">Juri {juriNumber}</p>
        <p className="text-2xl font-black text-yellow-400">
          {nilaiA.toFixed(2)}
        </p>
        {isCompleted && total !== null && (
          <p className="text-green-400 text-sm mt-1">
            Total: {total.toFixed(2)}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-3 sm:p-4 text-center border",
        isCompleted ? "border-green-500/50" : "border-gray-700"
      )}
    >
      <p className="text-gray-400 text-xs sm:text-sm mb-1">Juri {juriNumber}</p>
      <p className="text-2xl sm:text-3xl md:text-4xl font-black text-yellow-400">
        {nilaiA.toFixed(2)}
      </p>
      {isCompleted && total !== null && (
        <>
          <p className="text-gray-500 text-xs mt-1">+B: {nilaiB?.toFixed(2)}</p>
          <p className="text-green-400 font-bold text-sm sm:text-base mt-1">
            = {total.toFixed(2)}
          </p>
        </>
      )}
      {!isCompleted && (
        <p className="text-gray-500 text-xs mt-1 italic">Menilai...</p>
      )}
    </div>
  );
}

interface SeniScoreDisplayProps {
  scores: SeniScore[];
  participantName: string;
  variant?: "compact" | "display";
}

export function SeniScoreDisplay({
  scores,
  participantName,
  variant = "display",
}: SeniScoreDisplayProps) {
  // Calculate average nilai A from all juries
  const averageNilaiA = scores.length > 0
    ? scores.reduce((sum, s) => sum + s.nilaiA, 0) / scores.length
    : 9.90;

  // Calculate average total (only from completed scores)
  const completedScores = scores.filter(s => s.isCompleted && s.nilaiB !== null);
  const averageTotal = completedScores.length > 0
    ? completedScores.reduce((sum, s) => sum + s.nilaiA + (s.nilaiB || 0), 0) / completedScores.length
    : null;

  if (variant === "compact") {
    return (
      <div className="bg-gray-800/50 rounded-lg p-4">
        <div className="text-center mb-4">
          <p className="text-sm text-gray-400">Rata-rata Nilai A</p>
          <p className="text-3xl font-black text-yellow-400">
            {averageNilaiA.toFixed(2)}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {scores.map((score) => (
            <SeniScoreCard
              key={score.id}
              juriNumber={score.juriNumber}
              nilaiA={score.nilaiA}
              nilaiB={score.nilaiB}
              isCompleted={score.isCompleted}
              variant="compact"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="text-center mb-4 sm:mb-6 md:mb-8">
        <h2 className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-1">
          Peserta
        </h2>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white">
          {participantName}
        </h1>
      </div>

      {/* Main Score */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-block bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 sm:p-8 border-2 border-yellow-500/30">
          <p className="text-sm sm:text-base md:text-lg text-gray-400 mb-2">
            Rata-rata Nilai A
          </p>
          <p className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            {averageNilaiA.toFixed(2)}
          </p>
          {averageTotal !== null && (
            <p className="text-lg sm:text-xl md:text-2xl text-green-400 mt-2">
              Rata-rata Total: {averageTotal.toFixed(2)}
            </p>
          )}
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {completedScores.length}/{scores.length} juri selesai
          </p>
        </div>
      </div>

      {/* Jury Scores Grid */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
          {scores.map((score) => (
            <SeniScoreCard
              key={score.id}
              juriNumber={score.juriNumber}
              nilaiA={score.nilaiA}
              nilaiB={score.nilaiB}
              isCompleted={score.isCompleted}
              variant="display"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
