"use client";

import { useState, useCallback, use, useEffect } from "react";
import { useSeniScore } from "@/hooks/useSeniRealtime";
import { SeniMovementGrid } from "@/components/SeniMovementButton";
import { MOVEMENTS_PER_JURUS, TOTAL_JURUS, INITIAL_NILAI_A, MAX_NILAI_B, MIN_NILAI_B } from "@/lib/seniConstants";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";
import { ArrowLeft, Loader2, ChevronRight, Check } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ sessionId: string; juriNumber: string }>;
}

export default function SeniJuriPage({ params }: PageProps) {
  const { sessionId, juriNumber: juriNumberStr } = use(params);
  const juriNumber = parseInt(juriNumberStr);
  const { score, loading, error, refetch } = useSeniScore(sessionId, juriNumber);
  const [isUpdating, setIsUpdating] = useState(false);
  const [localWrongMovements, setLocalWrongMovements] = useState<Record<string, boolean[]>>({});
  const [nilaiBInput, setNilaiBInput] = useState("");

  // Initialize local state from fetched data
  useEffect(() => {
    if (score) {
      try {
        const parsed = JSON.parse(score.wrongMovements);
        setLocalWrongMovements(parsed);
      } catch {
        setLocalWrongMovements({});
      }
    }
  }, [score]);

  const currentJurus = score?.currentJurus || 1;
  const movementsForCurrentJurus = MOVEMENTS_PER_JURUS[currentJurus - 1] || 0;
  const isLastJurus = currentJurus > TOTAL_JURUS;

  // Get wrong movements for current jurus
  const currentWrongMovements = localWrongMovements[currentJurus.toString()] || 
    Array(movementsForCurrentJurus).fill(false);

  // Toggle movement wrong/correct
  const handleToggleMovement = useCallback(
    async (index: number) => {
      if (!score || isUpdating || isLastJurus) return;

      const jurusKey = currentJurus.toString();
      const currentJurusMovements = localWrongMovements[jurusKey] || 
        Array(movementsForCurrentJurus).fill(false);
      
      const newMovements = [...currentJurusMovements];
      newMovements[index] = !newMovements[index];

      const newWrongMovements = {
        ...localWrongMovements,
        [jurusKey]: newMovements,
      };

      setLocalWrongMovements(newWrongMovements);
      setIsUpdating(true);

      try {
        const response = await fetch(`/api/seni/${sessionId}/score`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            juriNumber,
            wrongMovements: newWrongMovements,
          }),
        });

        if (!response.ok) {
          throw new Error("Gagal memperbarui gerakan");
        }

        refetch();
      } catch {
        // Revert on error
        setLocalWrongMovements(localWrongMovements);
        toast.error("Gagal memperbarui gerakan");
      } finally {
        setIsUpdating(false);
      }
    },
    [score, currentJurus, localWrongMovements, movementsForCurrentJurus, sessionId, juriNumber, isUpdating, isLastJurus, refetch]
  );

  // Go to next jurus
  const handleNextJurus = useCallback(async () => {
    if (!score || isUpdating) return;

    const nextJurus = currentJurus + 1;

    setIsUpdating(true);

    try {
      const response = await fetch(`/api/seni/${sessionId}/score`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          juriNumber,
          currentJurus: nextJurus,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal pindah jurus");
      }

      refetch();
    } catch {
      toast.error("Gagal pindah jurus");
    } finally {
      setIsUpdating(false);
    }
  }, [score, currentJurus, sessionId, juriNumber, isUpdating, refetch]);

  // Submit final score with nilai B
  const handleSubmitFinal = useCallback(async () => {
    if (!score || isUpdating) return;

    const nilaiB = parseFloat(nilaiBInput);
    if (isNaN(nilaiB) || nilaiB < MIN_NILAI_B || nilaiB > MAX_NILAI_B) {
      toast.error(`Nilai B harus antara ${MIN_NILAI_B} dan ${MAX_NILAI_B}`);
      return;
    }

    setIsUpdating(true);

    try {
      const response = await fetch(`/api/seni/${sessionId}/score`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          juriNumber,
          nilaiB,
          isCompleted: true,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal submit nilai");
      }

      toast.success("Penilaian berhasil disimpan!");
      refetch();
    } catch {
      toast.error("Gagal submit nilai");
    } finally {
      setIsUpdating(false);
    }
  }, [score, nilaiBInput, sessionId, juriNumber, isUpdating, refetch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Loader2 className="w-12 h-12 animate-spin text-white" />
      </div>
    );
  }

  if (error || !score) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <p className="text-xl mb-4">Data tidak ditemukan</p>
        <Link href="/admin" className="text-purple-400 hover:underline">
          Kembali ke Admin
        </Link>
      </div>
    );
  }

  // If already completed, show summary
  if (score.isCompleted) {
    const total = score.nilaiA + (score.nilaiB || 0);
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        <Toaster position="top-center" richColors />

        {/* Header */}
        <header className="p-2 sm:p-4 border-b border-gray-800">
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/admin" className="p-1.5 sm:p-2 hover:bg-gray-800 rounded-lg transition">
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Juri {juriNumber} - Selesai</h1>
              <p className="text-green-400 text-xs sm:text-sm flex items-center gap-1">
                <Check className="w-4 h-4" /> Penilaian sudah disimpan
              </p>
            </div>
          </div>
        </header>

        {/* Completed Summary */}
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="bg-gradient-to-br from-green-900/50 to-green-800/50 rounded-2xl p-8 text-center border-2 border-green-500/50">
            <Check className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-6">Penilaian Selesai</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm">Nilai A</p>
                <p className="text-4xl font-black text-yellow-400">{score.nilaiA.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Nilai B</p>
                <p className="text-2xl font-bold text-blue-400">+{score.nilaiB?.toFixed(2)}</p>
              </div>
              <div className="pt-4 border-t border-gray-700">
                <p className="text-gray-400 text-sm">Total</p>
                <p className="text-5xl font-black text-green-400">{total.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <Link href="/admin" className="mt-8">
            <Button variant="outline" className="text-white border-gray-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Admin
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Final scoring screen (after all jurus)
  if (isLastJurus) {
    const total = score.nilaiA + (parseFloat(nilaiBInput) || 0);
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        <Toaster position="top-center" richColors />

        {/* Header */}
        <header className="p-2 sm:p-4 border-b border-gray-800">
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/admin" className="p-1.5 sm:p-2 hover:bg-gray-800 rounded-lg transition">
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Juri {juriNumber}</h1>
              <p className="text-purple-400 text-xs sm:text-sm">Penilaian Akhir</p>
            </div>
          </div>
        </header>

        {/* Final Scoring Form */}
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/50 rounded-2xl p-6 sm:p-8 w-full max-w-md border-2 border-purple-500/50">
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">
              Semua Jurus Selesai!
            </h2>

            {/* Nilai A Display */}
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-1">Nilai A</p>
              <p className="text-5xl sm:text-6xl font-black text-yellow-400">
                {score.nilaiA.toFixed(2)}
              </p>
            </div>

            {/* Nilai B Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-purple-300">
                Input Nilai B (0 - 0.10)
              </label>
              <input
                type="number"
                step="0.01"
                min={MIN_NILAI_B}
                max={MAX_NILAI_B}
                value={nilaiBInput}
                onChange={(e) => setNilaiBInput(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 text-2xl font-bold text-center border-2 border-purple-400 rounded-lg focus:border-purple-300 focus:outline-none bg-gray-800 text-white"
              />
            </div>

            {/* Total Preview */}
            <div className="text-center mb-6 p-4 bg-gray-800/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">Total</p>
              <p className="text-4xl font-black text-green-400">
                {total.toFixed(2)}
              </p>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmitFinal}
              disabled={isUpdating || !nilaiBInput}
              className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-700"
            >
              {isUpdating ? (
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
              ) : (
                <Check className="w-5 h-5 mr-2" />
              )}
              Submit Nilai
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Normal scoring screen
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="p-2 sm:p-4 border-b border-gray-800">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/admin" className="p-1.5 sm:p-2 hover:bg-gray-800 rounded-lg transition">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-bold">Juri {juriNumber}</h1>
            <p className="text-purple-400 text-xs sm:text-sm">
              Jurus {currentJurus} dari {TOTAL_JURUS}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Nilai A</p>
            <p className="text-xl sm:text-2xl font-black text-yellow-400">
              {score.nilaiA.toFixed(2)}
            </p>
          </div>
        </div>
      </header>

      {/* Jurus Progress */}
      <div className="p-2 sm:p-4">
        <div className="flex gap-1">
          {Array.from({ length: TOTAL_JURUS }, (_, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full ${
                i + 1 < currentJurus
                  ? "bg-green-500"
                  : i + 1 === currentJurus
                  ? "bg-purple-500"
                  : "bg-gray-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="px-4 py-2 text-center">
        <p className="text-sm text-gray-400">
          Klik tombol untuk menandai gerakan <span className="text-red-400 font-medium">SALAH</span>
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Jurus {currentJurus}: {movementsForCurrentJurus} gerakan
        </p>
      </div>

      {/* Movement Buttons */}
      <div className="flex-1 p-4 flex items-center justify-center">
        <div className="w-full max-w-lg">
          <SeniMovementGrid
            totalMovements={movementsForCurrentJurus}
            wrongMovements={currentWrongMovements}
            onToggle={handleToggleMovement}
            disabled={isUpdating}
          />
        </div>
      </div>

      {/* Wrong Count & Next Button */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-400">
            Gerakan salah di jurus ini:{" "}
            <span className="text-red-400 font-bold">
              {currentWrongMovements.filter(Boolean).length}
            </span>
          </p>
        </div>
        <Button
          onClick={handleNextJurus}
          disabled={isUpdating}
          className="w-full h-14 text-lg font-bold bg-purple-600 hover:bg-purple-700"
        >
          {isUpdating ? (
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <ChevronRight className="w-5 h-5 mr-2" />
          )}
          {currentJurus === TOTAL_JURUS ? "Selesai - Input Nilai B" : `Jurus ${currentJurus + 1}`}
        </Button>
      </div>
    </div>
  );
}
