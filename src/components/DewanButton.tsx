"use client";

import { cn } from "@/lib/utils";

type ViolationType = "binaan" | "teguran" | "peringatan" | "jatuhan";

interface DewanButtonProps {
  corner: "red" | "blue";
  violationType: ViolationType;
  onClick: () => void;
  onRequestVerification?: () => void;
  disabled?: boolean;
  count?: number;
  limit?: number;
}

const violationLabels: Record<ViolationType, string> = {
  binaan: "Binaan",
  teguran: "Teguran",
  peringatan: "Peringatan",
  jatuhan: "Jatuhan",
};

const violationColors: Record<ViolationType, string> = {
  binaan: "bg-yellow-500 hover:bg-yellow-600 border-yellow-700",
  teguran: "bg-orange-500 hover:bg-orange-600 border-orange-700",
  peringatan: "bg-red-600 hover:bg-red-700 border-red-800",
  jatuhan: "bg-purple-600 hover:bg-purple-700 border-purple-800",
};

export function DewanButton({
  corner,
  violationType,
  onClick,
  onRequestVerification,
  disabled = false,
  count,
  limit,
}: DewanButtonProps) {
  const isRed = corner === "red";
  const showVerifyButton = violationType === "jatuhan" && onRequestVerification;

  return (
    <div className="flex flex-col gap-1.5 sm:gap-2">
      <button
        onClick={onClick}
        disabled={disabled}
        className={cn(
          "dewan-button w-full flex items-center justify-between px-3 sm:px-6",
          "text-white shadow-md border-2",
          "min-h-[60px] sm:min-h-[80px] text-sm sm:text-lg",
          violationColors[violationType],
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <span className="font-bold">{violationLabels[violationType]}</span>
        {count !== undefined && limit !== undefined && (
          <span className="text-xl sm:text-2xl font-black">
            {count}/{limit}
          </span>
        )}
        {count !== undefined && limit === undefined && (
          <span className="text-xl sm:text-2xl font-black">{count}</span>
        )}
      </button>

      {showVerifyButton && (
        <button
          onClick={onRequestVerification}
          disabled={disabled}
          className={cn(
            "dewan-button w-full flex items-center justify-center px-3 sm:px-6",
            "text-white shadow-md border-2",
            "min-h-[60px] sm:min-h-[80px] text-sm sm:text-lg",
            isRed
              ? "bg-red-800 hover:bg-red-900 border-red-950"
              : "bg-blue-800 hover:bg-blue-900 border-blue-950",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          <span className="font-bold">Minta Verifikasi Juri</span>
        </button>
      )}
    </div>
  );
}

