"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { markMaterialProgressAction } from "@/lib/actions/material";

interface MaterialReaderActionsProps {
  materialId: string;
  initialCompleted: boolean;
}

export function MaterialReaderActions({
  materialId,
  initialCompleted,
}: MaterialReaderActionsProps) {
  const [completed, setCompleted] = React.useState(initialCompleted);
  const [loading, setLoading] = React.useState(false);

  const handleToggle = async () => {
    setLoading(true);
    const nextState = !completed;
    try {
      const res = await markMaterialProgressAction(materialId, nextState);
      if (res.success) {
        setCompleted(nextState);
      } else {
        alert(res.error || "Gagal memperbarui status.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={handleToggle}
        disabled={loading}
        className={`text-xs font-semibold h-9 px-4 transition-all ${
          completed
            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
            : "bg-slate-900 hover:bg-slate-800 text-white"
        }`}
      >
        {loading ? (
          <>
            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            Menyimpan...
          </>
        ) : completed ? (
          <>
            <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
            Selesai Dibaca
          </>
        ) : (
          <>
            <Circle className="mr-1.5 h-3.5 w-3.5" />
            Tandai Selesai Dibaca
          </>
        )}
      </Button>
    </div>
  );
}
