"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface FallVerificationModalProps {
  isOpen: boolean;
  fallCorner: "red" | "blue" | null;
  onAccept: () => void;
  onReject: () => void;
  isLoading?: boolean;
}

export function FallVerificationModal({
  isOpen,
  fallCorner,
  onAccept,
  onReject,
  isLoading = false,
}: FallVerificationModalProps) {
  const cornerLabel = fallCorner === "red" ? "MERAH" : "BIRU";
  const cornerColor = fallCorner === "red" ? "text-red-600" : "text-blue-600";

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            Verifikasi Jatuhan
          </DialogTitle>
          <DialogDescription className="text-center text-lg pt-4">
            Dewan mengajukan jatuhan untuk sudut{" "}
            <span className={`font-bold ${cornerColor}`}>{cornerLabel}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          <p className="text-center text-muted-foreground">
            Apakah jatuhan tersebut valid?
          </p>
        </div>

        <DialogFooter className="flex-row gap-4 sm:justify-center">
          <Button
            variant="destructive"
            size="lg"
            onClick={onReject}
            disabled={isLoading}
            className="flex-1 h-16 text-xl"
          >
            Tolak
          </Button>
          <Button
            size="lg"
            onClick={onAccept}
            disabled={isLoading}
            className="flex-1 h-16 text-xl bg-green-600 hover:bg-green-700"
          >
            Terima
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
