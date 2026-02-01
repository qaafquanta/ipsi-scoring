// Konstanta untuk penilaian Seni Pencak Silat

// Jumlah gerakan per jurus (14 jurus)
export const MOVEMENTS_PER_JURUS = [7, 6, 6, 7, 6, 8, 11, 7, 6, 12, 6, 4, 5, 9];

// Total jumlah jurus
export const TOTAL_JURUS = 14;

// Nilai awal A
export const INITIAL_NILAI_A = 9.90;

// Pengurangan per gerakan salah
export const DEDUCTION_PER_WRONG = 0.01;

// Range nilai B
export const MAX_NILAI_B = 0.1;
export const MIN_NILAI_B = 0;

// Helper function untuk mendapatkan total gerakan salah dari object wrongMovements
export function countWrongMovements(wrongMovements: Record<string, boolean[]>): number {
  let count = 0;
  for (const jurus of Object.values(wrongMovements)) {
    count += jurus.filter(Boolean).length;
  }
  return count;
}

// Helper function untuk menghitung nilai A berdasarkan gerakan salah
export function calculateNilaiA(wrongMovements: Record<string, boolean[]>): number {
  const wrongCount = countWrongMovements(wrongMovements);
  const nilaiA = INITIAL_NILAI_A - (wrongCount * DEDUCTION_PER_WRONG);
  return Math.max(0, Number(nilaiA.toFixed(2))); // Minimum 0, rounded to 2 decimals
}
