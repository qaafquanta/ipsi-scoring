"use client";

import { use } from "react";
import { useMatchRealtime } from "@/hooks/useMatchRealtime";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { ViolationStatus } from "@/components/ViolationStatus";
import { Loader2 } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ matchId: string }>;
}

export default function DisplayPage({ params }: PageProps) {
  const { matchId } = use(params);
  const { match, loading, error } = useMatchRealtime(matchId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Loader2 className="w-16 h-16 animate-spin text-white" />
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <p className="text-2xl mb-4">Pertandingan tidak ditemukan</p>
        <Link href="/admin" className="text-blue-400 hover:underline text-xl">
          Kembali ke Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-800 via-gray-900 to-blue-800 p-4">
        <h1 className="text-center text-4xl md:text-5xl font-black tracking-wider">
          PENCAK SILAT
        </h1>
      </header>

      {/* Main Score Display */}
      <div className="flex-1">
        <ScoreDisplay match={match} variant="tv" />
      </div>

      {/* Violations Footer */}
      <footer className="bg-gray-900 p-6">
        <div className="grid grid-cols-2 gap-8 max-w-6xl mx-auto">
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
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="text-center animate-pulse">
            <div
              className={`text-6xl font-black mb-4 ${
                match.fallCorner === "red" ? "text-red-500" : "text-blue-500"
              }`}
            >
              VERIFIKASI JATUHAN
            </div>
            <div className="text-3xl text-white">
              Sudut {match.fallCorner === "red" ? "MERAH" : "BIRU"}
            </div>
            <div className="text-xl text-gray-400 mt-4">
              Menunggu keputusan juri...
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
