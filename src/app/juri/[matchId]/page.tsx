"use client";

import { useState, useCallback, use } from "react";
import { useMatchRealtime } from "@/hooks/useMatchRealtime";
import { JuriButton } from "@/components/JuriButton";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { FallVerificationModal } from "@/components/FallVerificationModal";
import { Toaster, toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ matchId: string }>;
}

export default function JuriPage({ params }: PageProps) {
  const { matchId } = use(params);
  const { match, loading, error, refetch } = useMatchRealtime(matchId);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const updateScore = useCallback(
    async (field: "redPunch" | "redKick" | "bluePunch" | "blueKick") => {
      if (!match || isUpdating) return;

      setIsUpdating(true);
      try {
        const response = await fetch(`/api/matches/${matchId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [field]: match[field] + 1 }),
        });

        if (!response.ok) {
          throw new Error("Gagal memperbarui skor");
        }

        refetch();
      } catch {
        toast.error("Gagal memperbarui skor");
      } finally {
        setIsUpdating(false);
      }
    },
    [match, matchId, isUpdating, refetch]
  );

  const handleVerifyFall = useCallback(
    async (accepted: boolean) => {
      if (!match || isVerifying) return;

      setIsVerifying(true);
      try {
        const response = await fetch(`/api/matches/${matchId}/verify-fall`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accepted }),
        });

        if (!response.ok) {
          throw new Error("Gagal memverifikasi jatuhan");
        }

        toast.success(accepted ? "Jatuhan diterima" : "Jatuhan ditolak");
        refetch();
      } catch {
        toast.error("Gagal memverifikasi jatuhan");
      } finally {
        setIsVerifying(false);
      }
    },
    [match, matchId, isVerifying, refetch]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Loader2 className="w-12 h-12 animate-spin text-white" />
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <p className="text-xl mb-4">Pertandingan tidak ditemukan</p>
        <Link href="/admin" className="text-blue-400 hover:underline">
          Kembali ke Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="p-2 sm:p-4 border-b border-gray-800">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/admin"
            className="p-1.5 sm:p-2 hover:bg-gray-800 rounded-lg transition"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>
          <div>
            <h1 className="text-lg sm:text-xl font-bold">Panel Juri</h1>
            <p className="text-gray-400 text-xs sm:text-sm">
              {match.redCornerName} vs {match.blueCornerName}
            </p>
          </div>
        </div>
      </header>

      {/* Score Display */}
      <div className="p-2 sm:p-4">
        <ScoreDisplay match={match} variant="compact" />
      </div>

      {/* Scoring Buttons Grid */}
      <div className="flex-1 p-2 sm:p-4 grid grid-cols-2 gap-2 sm:gap-4">
        <JuriButton
          corner="red"
          type="punch"
          onClick={() => updateScore("redPunch")}
          disabled={isUpdating}
          count={match.redPunch}
        />
        <JuriButton
          corner="blue"
          type="punch"
          onClick={() => updateScore("bluePunch")}
          disabled={isUpdating}
          count={match.bluePunch}
        />
        <JuriButton
          corner="red"
          type="kick"
          onClick={() => updateScore("redKick")}
          disabled={isUpdating}
          count={match.redKick}
        />
        <JuriButton
          corner="blue"
          type="kick"
          onClick={() => updateScore("blueKick")}
          disabled={isUpdating}
          count={match.blueKick}
        />
      </div>

      {/* Fall Verification Modal */}
      <FallVerificationModal
        isOpen={match.fallPendingVerification}
        fallCorner={match.fallCorner as "red" | "blue" | null}
        onAccept={() => handleVerifyFall(true)}
        onReject={() => handleVerifyFall(false)}
        isLoading={isVerifying}
      />
    </div>
  );
}
