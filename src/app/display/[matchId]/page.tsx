"use client";

import { use } from "react";
import { useMatchRealtime } from "@/hooks/useMatchRealtime";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { ViolationStatus } from "@/components/ViolationStatus";
import { Loader2 } from "lucide-react";
import { GiHighKick } from "react-icons/gi";
import Link from "next/link";

interface PageProps {
  params: Promise<{ matchId: string }>;
}

export default function DisplayPage({ params }: PageProps) {
  const { matchId } = use(params);
  const { match, loading, error } = useMatchRealtime(matchId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="relative">
          <div className="absolute inset-0 blur-xl bg-gradient-to-r from-red-500 to-blue-500 opacity-50 animate-pulse" />
          <Loader2 className="w-16 h-16 animate-spin text-white relative" />
        </div>
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        <p className="text-2xl mb-4">Pertandingan tidak ditemukan</p>
        <Link href="/admin" className="text-blue-400 hover:underline text-xl">
          Kembali ke Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-red-900/20 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent" />
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-red-900/80 via-gray-900/90 to-blue-900/80 backdrop-blur-sm border-b border-white/10">
        <div className="py-2 sm:py-4 px-4">
          {/* Top Bar - Event Info */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-1 sm:mb-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-yellow-500" />
            <span className="text-[10px] sm:text-xs text-yellow-500/80 tracking-[0.3em] uppercase font-medium">
              Pertandingan Langsung
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-yellow-500/50 to-yellow-500" />
          </div>
          
          {/* Main Title */}
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            <GiHighKick className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 text-yellow-500" />
            <h1 className="text-center text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-wider bg-gradient-to-r from-red-400 via-yellow-300 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
              PENCAK SILAT
            </h1>
            <GiHighKick className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 text-yellow-500 scale-x-[-1]" />
          </div>
          
          {/* Subtitle */}
          <p className="text-center text-[10px] sm:text-xs md:text-sm text-gray-400 tracking-[0.2em] uppercase mt-1">
            Seni Bela Diri Indonesia
          </p>
        </div>
      </header>

      {/* Main Score Display */}
      <div className="flex-1 relative z-10">
        <ScoreDisplay match={match} variant="tv" />
      </div>

      {/* Violations Footer */}
      <footer className="relative z-10 bg-gradient-to-r from-gray-900/95 via-black/95 to-gray-900/95 backdrop-blur-sm border-t border-white/10 p-3 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-8 max-w-6xl mx-auto">
          <ViolationStatus
            corner="red"
            binaan={match.redBinaan}
            teguran={match.redTeguran}
            peringatan={match.redPeringatan}
            variant="tv"
          />
          <ViolationStatus
            corner="blue"
            binaan={match.blueBinaan}
            teguran={match.blueTeguran}
            peringatan={match.bluePeringatan}
            variant="tv"
          />
        </div>
      </footer>

      {/* Fall Verification Alert */}
      {match.fallPendingVerification && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="text-center">
            {/* Animated Ring */}
            <div className="relative inline-block mb-6">
              <div className={`absolute inset-0 rounded-full ${match.fallCorner === "red" ? "bg-red-500" : "bg-blue-500"} animate-ping opacity-30`} />
              <div className={`relative w-24 h-24 sm:w-32 sm:h-32 rounded-full ${match.fallCorner === "red" ? "bg-gradient-to-br from-red-500 to-red-700" : "bg-gradient-to-br from-blue-500 to-blue-700"} flex items-center justify-center shadow-2xl`}>
                <GiHighKick className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
              </div>
            </div>
            
            <div
              className={`text-3xl sm:text-4xl md:text-6xl font-black mb-2 sm:mb-4 ${
                match.fallCorner === "red" ? "text-red-500" : "text-blue-500"
              } animate-pulse`}
            >
              VERIFIKASI JATUHAN
            </div>
            <div className="text-xl sm:text-2xl md:text-3xl text-white mb-2">
              Sudut {match.fallCorner === "red" ? "MERAH" : "BIRU"}
            </div>
            <div className="text-sm sm:text-base md:text-xl text-gray-400 mt-2 sm:mt-4">
              Menunggu keputusan juri...
            </div>
            
            {/* Loading Dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
