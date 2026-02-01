"use client";

import { cn } from "@/lib/utils";
import type { Match } from "@/hooks/useMatchRealtime";
import { GiPunch, GiHighKick } from "react-icons/gi";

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
      <div className="flex items-center justify-center gap-2 sm:gap-4 py-2 sm:py-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-red-600 font-bold text-sm sm:text-xl">MERAH</span>
          <span className="text-2xl sm:text-4xl font-black text-red-600">{redTotal}</span>
        </div>
        <span className="text-xl sm:text-3xl font-bold text-gray-400">-</span>
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-2xl sm:text-4xl font-black text-blue-600">{blueTotal}</span>
          <span className="text-blue-600 font-bold text-sm sm:text-xl">BIRU</span>
        </div>
      </div>
    );
  }

  if (variant === "tv") {
    return (
      <div className="flex flex-col sm:flex-row items-stretch justify-center w-full h-full relative overflow-hidden">
        {/* Background Animation Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-50" />
        
        {/* Red Corner */}
        <div className="flex-1 relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-900" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10" />
          
          {/* Glowing Effect */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-red-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-yellow-500/20 rounded-full blur-2xl" />
          
          {/* Content */}
          <div className="relative z-10 p-3 sm:p-6 md:p-8 flex flex-col h-full">
            {/* Corner Badge */}
            <div className="text-center mb-2 sm:mb-4">
              <div className="inline-block">
                <div className="bg-gradient-to-r from-red-400 via-red-300 to-red-400 text-red-900 px-4 sm:px-8 py-1 sm:py-2 rounded-full font-black text-xs sm:text-sm md:text-lg tracking-[0.2em] uppercase shadow-lg">
                  Sudut Merah
                </div>
              </div>
              <p className="tv-name mt-2 sm:mt-3 text-white drop-shadow-lg uppercase tracking-wider">
                {match.redCornerName}
              </p>
            </div>

            {/* Main Score */}
            <div className="flex-1 flex items-center justify-center">
              <div className="relative">
                {/* Score Glow */}
                <div className="absolute inset-0 blur-2xl bg-white/30 rounded-full scale-150" />
                <span className="tv-score relative text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  {redTotal}
                </span>
              </div>
            </div>

            {/* Attack Stats */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-2 sm:mt-4">
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-2 sm:p-4 border border-red-400/30">
                <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1">
                  <GiPunch className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400 scale-x-[-1]" />
                  <span className="tv-label text-red-200 uppercase tracking-wider">Pukulan</span>
                  <GiPunch className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400 " />
                </div>
                <p className="text-2xl sm:text-4xl md:text-5xl font-black text-center text-white">
                  {match.redPunch}
                </p>
                <p className="text-xs sm:text-sm text-red-300/70 text-center">+1 poin</p>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-2 sm:p-4 border border-red-400/30">
                <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1">
                  <GiHighKick className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400" />
                  <span className="tv-label text-red-200 uppercase tracking-wider">Tendangan</span>
                  <GiHighKick className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400 scale-x-[-1]" />
                </div>
                <p className="text-2xl sm:text-4xl md:text-5xl font-black text-center text-white">
                  {match.redKick}
                </p>
                <p className="text-xs sm:text-sm text-red-300/70 text-center">+2 poin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Divider with VS */}
        <div className="relative h-2 sm:h-auto sm:w-4 md:w-6 bg-gradient-to-b sm:bg-gradient-to-r from-red-600 via-yellow-500 to-blue-600 flex items-center justify-center z-10">
          <div className="absolute bg-black rounded-full p-1 sm:p-2 md:p-3 shadow-2xl border-2 border-yellow-500/50">
            <span className="text-xs sm:text-lg md:text-2xl font-black text-yellow-500">VS</span>
          </div>
        </div>

        {/* Blue Corner */}
        <div className="flex-1 relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-bl from-blue-600 via-blue-700 to-blue-900" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10" />
          
          {/* Glowing Effect */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl" />
          
          {/* Content */}
          <div className="relative z-10 p-3 sm:p-6 md:p-8 flex flex-col h-full">
            {/* Corner Badge */}
            <div className="text-center mb-2 sm:mb-4">
              <div className="inline-block">
                <div className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-400 text-blue-900 px-4 sm:px-8 py-1 sm:py-2 rounded-full font-black text-xs sm:text-sm md:text-lg tracking-[0.2em] uppercase shadow-lg">
                  Sudut Biru
                </div>
              </div>
              <p className="tv-name mt-2 sm:mt-3 text-white drop-shadow-lg uppercase tracking-wider">
                {match.blueCornerName}
              </p>
            </div>

            {/* Main Score */}
            <div className="flex-1 flex items-center justify-center">
              <div className="relative">
                {/* Score Glow */}
                <div className="absolute inset-0 blur-2xl bg-white/30 rounded-full scale-150" />
                <span className="tv-score relative text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  {blueTotal}
                </span>
              </div>
            </div>

            {/* Attack Stats */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 mt-2 sm:mt-4">
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-2 sm:p-4 border border-blue-400/30">
                <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1">
                  <GiPunch className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400 scale-x-[-1]"/>
                  <span className="tv-label text-blue-200 uppercase tracking-wider">Pukulan</span>
                  <GiPunch className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400" />
                </div>
                <p className="text-2xl sm:text-4xl md:text-5xl font-black text-center text-white">
                  {match.bluePunch}
                </p>
                <p className="text-xs sm:text-sm text-blue-300/70 text-center">+1 poin</p>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-2 sm:p-4 border border-blue-400/30">
                <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1">
                  <GiHighKick className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400" />
                  <span className="tv-label text-blue-200 uppercase tracking-wider">Tendangan</span>
                  <GiHighKick className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400 scale-x-[-1]" />
                </div>
                <p className="text-2xl sm:text-4xl md:text-5xl font-black text-center text-white">
                  {match.blueKick}
                </p>
                <p className="text-xs sm:text-sm text-blue-300/70 text-center">+2 poin</p>
              </div>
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
            <span className="flex items-center gap-1">
              <GiPunch className="w-4 h-4" /> {match.redPunch}
            </span>
            <span className="flex items-center gap-1">
              <GiHighKick className="w-4 h-4" /> {match.redKick}
            </span>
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
            <span className="flex items-center gap-1">
              <GiPunch className="w-4 h-4" /> {match.bluePunch}
            </span>
            <span className="flex items-center gap-1">
              <GiHighKick className="w-4 h-4" /> {match.blueKick}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
