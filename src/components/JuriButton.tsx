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
        "juri-button w-full flex flex-col items-center justify-center gap-2",
        "text-white shadow-lg border-4",
        isRed
          ? "bg-[var(--red-corner)] hover:bg-[var(--red-corner-hover)] border-red-800"
          : "bg-[var(--blue-corner)] hover:bg-[var(--blue-corner-hover)] border-blue-800",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <span className="text-lg uppercase tracking-wider opacity-80">
        {cornerLabel}
      </span>
      <span className="text-3xl font-black">{label}</span>
      {count !== undefined && (
        <span className="text-5xl font-black mt-1">{count}</span>
      )}
    </button>
  );
}
