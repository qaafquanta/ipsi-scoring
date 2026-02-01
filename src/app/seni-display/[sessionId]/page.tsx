"use client";

import { use } from "react";
import { useSeniSession } from "@/hooks/useSeniRealtime";
import { SeniScoreDisplay } from "@/components/SeniScoreDisplay";
import { Loader2 } from "lucide-react";
import { GiHighKick } from "react-icons/gi";
import Link from "next/link";

interface PageProps {
  params: Promise<{ sessionId: string }>;
}

export default function SeniDisplayPage({ params }: PageProps) {
  const { sessionId } = use(params);
  const { session, loading, error } = useSeniSession(sessionId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-black to-purple-900">
        <div className="relative">
          <div className="absolute inset-0 blur-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-50 animate-pulse" />
          <Loader2 className="w-16 h-16 animate-spin text-white relative" />
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 via-black to-purple-900 text-white">
        <p className="text-2xl mb-4">Sesi tidak ditemukan</p>
        <Link href="/admin" className="text-purple-400 hover:underline text-xl">
          Kembali ke Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-black to-pink-900/50" />
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-purple-900/80 via-gray-900/90 to-pink-900/80 backdrop-blur-sm border-b border-white/10">
        <div className="py-2 sm:py-4 px-4">
          {/* Top Bar - Event Info */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-1 sm:mb-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-500/50 to-yellow-500" />
            <span className="text-[10px] sm:text-xs text-yellow-500/80 tracking-[0.3em] uppercase font-medium">
              Penilaian Langsung
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-yellow-500/50 to-yellow-500" />
          </div>
          
          {/* Main Title */}
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            <GiHighKick className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 text-yellow-500" />
            <h1 className="text-center text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-wider bg-gradient-to-r from-purple-400 via-yellow-300 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
              SENI TUNGGAL
            </h1>
            <GiHighKick className="w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 text-yellow-500 scale-x-[-1]" />
          </div>
          
          {/* Subtitle */}
          <p className="text-center text-[10px] sm:text-xs md:text-sm text-gray-400 tracking-[0.2em] uppercase mt-1">
            Pencak Silat Indonesia
          </p>
        </div>
      </header>

      {/* Main Score Display */}
      <div className="flex-1 relative z-10">
        <SeniScoreDisplay 
          scores={session.scores} 
          participantName={session.participantName}
          variant="display"
        />
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-gradient-to-r from-gray-900/95 via-black/95 to-gray-900/95 backdrop-blur-sm border-t border-white/10 py-3 sm:py-4">
        <div className="flex items-center justify-center gap-2">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500/50" />
          <p className="text-xs sm:text-sm text-gray-500">
            IPSI Scoring System
          </p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500/50" />
        </div>
      </footer>
    </div>
  );
}
