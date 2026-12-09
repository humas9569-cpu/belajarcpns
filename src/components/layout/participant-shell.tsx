"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ParticipantSidebar } from "@/components/layout/participant-sidebar";

interface ParticipantShellProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  children: React.ReactNode;
}

export function ParticipantShell({ user, children }: ParticipantShellProps) {
  const pathname = usePathname();
  // Ruang ujian CAT bebas distraksi (distraction-free mode)
  const isExamRoom = pathname.includes("/kerjakan");

  if (isExamRoom) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col w-full selection:bg-teal-500 selection:text-white">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-kertas-latar text-kertas-tinta">
      {/* 1. Sidebar Navigasi Vertikal (Sidebar-Only — Tanpa Top Header Sesuai FR-SHELL-001) */}
      <ParticipantSidebar user={user} />

      {/* 2. Area Konten Utama Aplikasi */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pt-16 md:pt-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
