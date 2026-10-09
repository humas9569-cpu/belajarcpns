"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play, Loader2 } from "lucide-react";
import { startExamAttemptAction } from "@/lib/actions/exam";

interface StartExamButtonProps {
  packageId: string;
  hasActiveAttempt?: boolean;
}

export function StartExamButton({ packageId, hasActiveAttempt = false }: StartExamButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleStart = async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await startExamAttemptAction(packageId);
      if (res.success && res.attemptId) {
        router.push(`/dashboard/ujian/${packageId}/kerjakan`);
      } else {
        setErrorMessage(res.error || "Gagal memulai sesi ujian.");
        setLoading(false);
      }
    } catch {
      setErrorMessage("Terjadi kesalahan jaringan.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button
        onClick={handleStart}
        disabled={loading}
        className="w-full sm:w-auto px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-all"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Menyiapkan Ruang Ujian...
          </>
        ) : hasActiveAttempt ? (
          <>
            <Play className="mr-2 h-4 w-4 fill-white" />
            Lanjutkan Sesi Ujian
          </>
        ) : (
          <>
            <Play className="mr-2 h-4 w-4 fill-white" />
            Mulai Ujian Sekarang
          </>
        )}
      </Button>

      {errorMessage && (
        <p className="text-xs text-rose-600 font-medium">{errorMessage}</p>
      )}
    </div>
  );
}
