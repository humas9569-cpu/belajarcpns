"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

interface AdminShellProps {
  admin: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
  children: React.ReactNode;
}

export function AdminShell({ admin, children }: AdminShellProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <div className="min-h-screen bg-kertas-gelap-latar text-kertas-gelap-teks">{children}</div>;
  }

  if (!admin) {
    return <div className="min-h-screen bg-kertas-gelap-latar text-kertas-gelap-teks">{children}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-kertas-gelap-latar text-kertas-gelap-teks md:flex-row">
      {/* 1. Sidebar Navigasi Admin */}
      <AdminSidebar adminName={admin.name} adminEmail={admin.email} />

      {/* 2. Area Konten Utama Admin */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
