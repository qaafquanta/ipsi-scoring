"use client";

import { cn } from "@/lib/utils";
import type { Match } from "@/hooks/useMatchRealtime";

interface ScoreDisplayProps {
  match: Match;
  variant?: "compact" | "full" | "tv";
}

export function ScoreDisplay({ match, variant = "full" }: ScoreDisplayProps) {
  // Calculate total scores
  // Pukulan = 1 point, Tendangan = 2 points
  const redTotal = match.redPunch + match.redKick * 2;
  const blueTotal = match.bluePunch + match.blueKick * 2;

  if (variant === "compact") {
    return (
      <div className="flex items-center justify-center gap-4 py-4">
        <div className="flex items-center gap-2">
          <span className="text-red-600 font-bold text-xl">MERAH</span>
          <span className="text-4xl font-black text-red-600">{redTotal}</span>
        </div>
        <span className="text-3xl font-bold text-gray-400">-</span>
        <div className="flex items-center gap-2">
          <span className="text-4xl font-black text-blue-600">{blueTotal}</span>
          <span className="text-blue-600 font-bold text-xl">BIRU</span>
        </div>
      </div>
    );
  }

  if (variant === "tv") {
    return (
      <div className="flex items-stretch justify-center w-full h-full">
        {/* Red Corner */}
        <div className="flex-1 bg-gradient-to-br from-red-600 to-red-800 text-white p-8 flex flex-col">
          <div className="text-center mb-4">
            <h2 className="tv-name text-red-200">SUDUT MERAH</h2>
            <p className="tv-label text-white/90">{match.redCornerName}</p>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <span className="tv-score">{redTotal}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center bg-white/10 rounded-lg p-4">
              <p className="tv-label text-red-200">Pukulan</p>
              <p className="text-4xl font-black">{match.redPunch}</p>
            </div>
            <div className="text-center bg-white/10 rounded-lg p-4">
              <p className="tv-label text-red-200">Tendangan</p>
              <p className="text-4xl font-black">{match.redKick}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-2 bg-gray-900" />

        {/* Blue Corner */}
        <div className="flex-1 bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 flex flex-col">
          <div className="text-center mb-4">
            <h2 className="tv-name text-blue-200">SUDUT BIRU</h2>
            <p className="tv-label text-white/90">{match.blueCornerName}</p>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <span className="tv-score">{blueTotal}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center bg-white/10 rounded-lg p-4">
              <p className="tv-label text-blue-200">Pukulan</p>
              <p className="text-4xl font-black">{match.bluePunch}</p>
            </div>
            <div className="text-center bg-white/10 rounded-lg p-4">
              <p className="tv-label text-blue-200">Tendangan</p>
              <p className="text-4xl font-black">{match.blueKick}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Full variant (default)
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between">
        {/* Red Corner */}
        <div className="text-center flex-1">
          <p className="text-sm font-semibold text-red-600 uppercase">Merah</p>
          <p className="text-lg font-bold truncate">{match.redCornerName}</p>
          <p className="text-5xl font-black text-red-600 my-2">{redTotal}</p>
          <div className="flex justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span>Pukulan: {match.redPunch}</span>
            <span>Tendangan: {match.redKick}</span>
          </div>
        </div>

        {/* VS */}
        <div className="px-6">
          <span className="text-3xl font-bold text-gray-400">VS</span>
        </div>

        {/* Blue Corner */}
        <div className="text-center flex-1">
          <p className="text-sm font-semibold text-blue-600 uppercase">Biru</p>
          <p className="text-lg font-bold truncate">{match.blueCornerName}</p>
          <p className="text-5xl font-black text-blue-600 my-2">{blueTotal}</p>
          <div className="flex justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span>Pukulan: {match.bluePunch}</span>
            <span>Tendangan: {match.blueKick}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
