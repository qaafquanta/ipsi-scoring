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
          "p-2 sm:p-4 rounded-xl backdrop-blur-sm border",
          isRed 
            ? "bg-gradient-to-br from-red-900/60 to-red-950/60 border-red-500/30" 
            : "bg-gradient-to-br from-blue-900/60 to-blue-950/60 border-blue-500/30"
        )}
      >
        {/* Corner Label */}
        <div className="text-center mb-2 sm:mb-3">
          <span className={cn(
            "text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase",
            isRed ? "text-red-400" : "text-blue-400"
          )}>
            Pelanggaran {isRed ? "Merah" : "Biru"}
          </span>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {/* Binaan */}
          <div className="flex items-center justify-between bg-black/20 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50" />
              <span className="text-xs sm:text-sm font-semibold text-yellow-300">Binaan</span>
            </div>
            <div className="flex gap-1 sm:gap-2">
              {binaanDots.map((filled, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300",
                    filled 
                      ? "bg-yellow-400 border-yellow-300 shadow-lg shadow-yellow-400/50" 
                      : "bg-transparent border-yellow-500/50"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Teguran */}
          <div className="flex items-center justify-between bg-black/20 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-orange-400 shadow-lg shadow-orange-400/50" />
              <span className="text-xs sm:text-sm font-semibold text-orange-300">Teguran</span>
            </div>
            <div className="flex gap-1 sm:gap-2">
              {teguranDots.map((filled, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-300",
                    filled 
                      ? "bg-orange-400 border-orange-300 shadow-lg shadow-orange-400/50" 
                      : "bg-transparent border-orange-500/50"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Peringatan */}
          <div className="flex items-center justify-between bg-black/20 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
              <span className="text-xs sm:text-sm font-semibold text-red-300">Peringatan</span>
            </div>
            <div className={cn(
              "px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg font-black text-lg sm:text-2xl",
              peringatan > 0 
                ? "bg-red-500/30 text-red-400 shadow-lg shadow-red-500/30" 
                : "bg-white/10 text-gray-500"
            )}>
              {peringatan > 0 ? peringatan : "-"}
            </div>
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
          <span className="text-sm font-medium text-black">Binaan</span>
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
          <span className="text-sm font-medium text-black">Teguran</span>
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
          <span className="text-sm font-medium text-black">Peringatan</span>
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
