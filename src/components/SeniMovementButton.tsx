"use client";

import { cn } from "@/lib/utils";

interface SeniMovementButtonProps {
  movementNumber: number;
  isWrong: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function SeniMovementButton({
  movementNumber,
  isWrong,
  onClick,
  disabled = false,
}: SeniMovementButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg font-bold text-xl sm:text-2xl transition-all duration-200 transform active:scale-95 shadow-lg",
        "flex items-center justify-center",
        isWrong
          ? "bg-gradient-to-br from-red-500 to-red-700 text-white ring-2 ring-red-300"
          : "bg-gradient-to-br from-green-500 to-green-700 text-white ring-2 ring-green-300",
        disabled && "opacity-50 cursor-not-allowed",
        !disabled && "hover:shadow-xl hover:scale-105 cursor-pointer"
      )}
    >
      {movementNumber}
    </button>
  );
}

interface SeniMovementGridProps {
  totalMovements: number;
  wrongMovements: boolean[];
  onToggle: (index: number) => void;
  disabled?: boolean;
}

export function SeniMovementGrid({
  totalMovements,
  wrongMovements,
  onToggle,
  disabled = false,
}: SeniMovementGridProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2 sm:gap-3 justify-items-center">
      {Array.from({ length: totalMovements }, (_, i) => (
        <SeniMovementButton
          key={i}
          movementNumber={i + 1}
          isWrong={wrongMovements[i] || false}
          onClick={() => onToggle(i)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
