"use client";

import { useState, useCallback, use } from "react";
import { useMatchRealtime } from "@/hooks/useMatchRealtime";
import { DewanButton } from "@/components/DewanButton";
import { ViolationStatus } from "@/components/ViolationStatus";
import { Toaster, toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ matchId: string }>;
}

type ViolationField =
  | "redBinaan"
  | "redTeguran"
  | "redPeringatan"
  | "blueBinaan"
  | "blueTeguran"
  | "bluePeringatan";

export default function DewanPage({ params }: PageProps) {
  const { matchId } = use(params);
  const { match, loading, error, refetch } = useMatchRealtime(matchId);
  const [isUpdating, setIsUpdating] = useState(false);

  const addViolation = useCallback(
    async (field: ViolationField) => {
      if (!match || isUpdating) return;

      setIsUpdating(true);
      try {
        const response = await fetch(`/api/matches/${matchId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [field]: match[field] + 1 }),
        });

        if (!response.ok) {
          throw new Error("Gagal mencatat pelanggaran");
        }

        refetch();
        toast.success("Pelanggaran dicatat");
      } catch {
        toast.error("Gagal mencatat pelanggaran");
      } finally {
        setIsUpdating(false);
      }
    },
    [match, matchId, isUpdating, refetch]
  );

  const requestFallVerification = useCallback(
    async (corner: "red" | "blue") => {
      if (!match || isUpdating) return;

      if (match.fallPendingVerification) {
        toast.error("Sudah ada jatuhan yang menunggu verifikasi");
        return;
      }

      setIsUpdating(true);
      try {
        const response = await fetch(`/api/matches/${matchId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fallPendingVerification: true,
            fallCorner: corner,
          }),
        });

        if (!response.ok) {
          throw new Error("Gagal mengajukan verifikasi jatuhan");
        }

        refetch();
        toast.success("Verifikasi jatuhan diajukan ke juri");
      } catch {
        toast.error("Gagal mengajukan verifikasi jatuhan");
      } finally {
        setIsUpdating(false);
      }
    },
    [match, matchId, isUpdating, refetch]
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
    <div className="min-h-screen bg-gray-900 text-white">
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
            <h1 className="text-lg sm:text-xl font-bold">Panel Dewan</h1>
            <p className="text-gray-400 text-xs sm:text-sm">
              {match.redCornerName} vs {match.blueCornerName}
            </p>
          </div>
        </div>
      </header>

      {/* Fall Verification Status */}
      {match.fallPendingVerification && (
        <div className="mx-2 sm:mx-4 mt-2 sm:mt-4 p-2 sm:p-4 bg-yellow-500/20 border border-yellow-500 rounded-lg animate-pulse">
          <p className="text-center text-yellow-400 font-bold text-sm sm:text-base">
            Menunggu verifikasi jatuhan dari Juri...
          </p>
        </div>
      )}

      {/* Violation Panels */}
      <div className="p-2 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Red Corner */}
        <div className="space-y-2 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-red-500 text-center py-1.5 sm:py-2 bg-red-500/20 rounded-lg">
            SUDUT MERAH
          </h2>

          {/* Current Status */}
          <ViolationStatus
            corner="red"
            binaan={match.redBinaan}
            teguran={match.redTeguran}
            peringatan={match.redPeringatan}
          />

          {/* Violation Buttons */}
          <div className="space-y-2 sm:space-y-3">
            <DewanButton
              corner="red"
              violationType="binaan"
              onClick={() => addViolation("redBinaan")}
              disabled={isUpdating}
              count={match.redBinaan}
              limit={2}
            />
            <DewanButton
              corner="red"
              violationType="teguran"
              onClick={() => addViolation("redTeguran")}
              disabled={isUpdating}
              count={match.redTeguran}
              limit={2}
            />
            <DewanButton
              corner="red"
              violationType="peringatan"
              onClick={() => addViolation("redPeringatan")}
              disabled={isUpdating}
              count={match.redPeringatan}
            />
            <DewanButton
              corner="red"
              violationType="jatuhan"
              onClick={() => {}}
              onRequestVerification={() => requestFallVerification("red")}
              disabled={isUpdating || match.fallPendingVerification}
            />
          </div>
        </div>

        {/* Blue Corner */}
        <div className="space-y-2 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-blue-500 text-center py-1.5 sm:py-2 bg-blue-500/20 rounded-lg">
            SUDUT BIRU
          </h2>

          {/* Current Status */}
          <ViolationStatus
            corner="blue"
            binaan={match.blueBinaan}
            teguran={match.blueTeguran}
            peringatan={match.bluePeringatan}
          />

          {/* Violation Buttons */}
          <div className="space-y-2 sm:space-y-3">
            <DewanButton
              corner="blue"
              violationType="binaan"
              onClick={() => addViolation("blueBinaan")}
              disabled={isUpdating}
              count={match.blueBinaan}
              limit={2}
            />
            <DewanButton
              corner="blue"
              violationType="teguran"
              onClick={() => addViolation("blueTeguran")}
              disabled={isUpdating}
              count={match.blueTeguran}
              limit={2}
            />
            <DewanButton
              corner="blue"
              violationType="peringatan"
              onClick={() => addViolation("bluePeringatan")}
              disabled={isUpdating}
              count={match.bluePeringatan}
            />
            <DewanButton
              corner="blue"
              violationType="jatuhan"
              onClick={() => {}}
              onRequestVerification={() => requestFallVerification("blue")}
              disabled={isUpdating || match.fallPendingVerification}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
