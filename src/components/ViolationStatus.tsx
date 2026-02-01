"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ViolationStatusProps {
  corner: "red" | "blue";
  binaan: number;
  teguran: number;
  peringatan: number;
  variant?: "compact" | "full" | "tv";
}

export function ViolationStatus({
  corner,
  binaan,
  teguran,
  peringatan,
  variant = "full",
}: ViolationStatusProps) {
  const isRed = corner === "red";

  // Create filled/empty dots for binaan and teguran
  const binaanDots = Array(2)
    .fill(0)
    .map((_, i) => i < binaan);
  const teguranDots = Array(2)
    .fill(0)
    .map((_, i) => i < teguran);

  if (variant === "tv") {
    return (
      <div
        className={cn(
          "p-4 rounded-lg",
          isRed ? "bg-red-900/50" : "bg-blue-900/50"
        )}
      >
        <div className="space-y-3">
          {/* Binaan */}
          <div className="flex items-center justify-between">
            <span className="tv-label text-yellow-300">Binaan</span>
            <div className="flex gap-2">
              {binaanDots.map((filled, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-6 h-6 rounded-full border-2 border-yellow-400",
                    filled ? "bg-yellow-400" : "bg-transparent"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Teguran */}
          <div className="flex items-center justify-between">
            <span className="tv-label text-orange-300">Teguran</span>
            <div className="flex gap-2">
              {teguranDots.map((filled, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-6 h-6 rounded-full border-2 border-orange-400",
                    filled ? "bg-orange-400" : "bg-transparent"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Peringatan */}
          <div className="flex items-center justify-between">
            <span className="tv-label text-red-300">Peringatan</span>
            <span className="text-2xl font-black text-red-400">
              {peringatan > 0 ? peringatan : "-"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-2">
        {binaan > 0 && (
          <Badge variant="secondary" className="bg-yellow-500 text-white">
            B:{binaan}
          </Badge>
        )}
        {teguran > 0 && (
          <Badge variant="secondary" className="bg-orange-500 text-white">
            T:{teguran}
          </Badge>
        )}
        {peringatan > 0 && (
          <Badge variant="destructive">P:{peringatan}</Badge>
        )}
      </div>
    );
  }

  // Full variant
  return (
    <div
      className={cn(
        "p-4 rounded-lg border-2",
        isRed
          ? "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
          : "bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800"
      )}
    >
      <h4
        className={cn(
          "font-bold mb-3",
          isRed ? "text-red-700 dark:text-red-300" : "text-blue-700 dark:text-blue-300"
        )}
      >
        {isRed ? "Sudut Merah" : "Sudut Biru"}
      </h4>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Binaan</span>
          <div className="flex gap-1">
            {binaanDots.map((filled, i) => (
              <div
                key={i}
                className={cn(
                  "w-4 h-4 rounded-full border-2",
                  filled
                    ? "bg-yellow-500 border-yellow-600"
                    : "bg-gray-200 border-gray-300 dark:bg-gray-700 dark:border-gray-600"
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Teguran</span>
          <div className="flex gap-1">
            {teguranDots.map((filled, i) => (
              <div
                key={i}
                className={cn(
                  "w-4 h-4 rounded-full border-2",
                  filled
                    ? "bg-orange-500 border-orange-600"
                    : "bg-gray-200 border-gray-300 dark:bg-gray-700 dark:border-gray-600"
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Peringatan</span>
          <Badge
            variant={peringatan > 0 ? "destructive" : "secondary"}
            className="min-w-[2rem] justify-center"
          >
            {peringatan}
          </Badge>
        </div>
      </div>
    </div>
  );
}
