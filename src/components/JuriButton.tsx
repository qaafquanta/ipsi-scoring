"use client";

import { cn } from "@/lib/utils";

interface JuriButtonProps {
  corner: "red" | "blue";
  type: "punch" | "kick";
  onClick: () => void;
  disabled?: boolean;
  count?: number;
}

export function JuriButton({
  corner,
  type,
  onClick,
  disabled = false,
  count,
}: JuriButtonProps) {
  const isRed = corner === "red";
  const isPunch = type === "punch";

  const label = isPunch ? "PUKULAN" : "TENDANGAN";
  const cornerLabel = isRed ? "MERAH" : "BIRU";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "juri-button w-full flex flex-col items-center justify-center gap-1 sm:gap-2",
        "text-white shadow-lg border-2 sm:border-4",
        "min-h-[80px] sm:min-h-[120px]",
        isRed
          ? "bg-[var(--red-corner)] hover:bg-[var(--red-corner-hover)] border-red-800"
          : "bg-[var(--blue-corner)] hover:bg-[var(--blue-corner-hover)] border-blue-800",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span className="text-xs sm:text-lg uppercase tracking-wider opacity-80">
        {cornerLabel}
      </span>
      <span className="text-xl sm:text-3xl font-black">{label}</span>
      {count !== undefined && (
        <span className="text-3xl sm:text-5xl font-black mt-0.5 sm:mt-1">{count}</span>
      )}
    </button>
  );
}

