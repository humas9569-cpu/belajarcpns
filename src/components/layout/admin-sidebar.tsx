"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileQuestion,
  Layers,
  Users,
  BookOpen,
  ShieldAlert,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { handleLogoutForm } from "@/lib/actions/auth";

interface AdminSidebarProps {
  adminName: string;
  adminEmail: string;
}

const adminNavItems = [
  {
    title: "Ringkasan Admin",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Bank Soal",
    href: "/admin/soal",
    icon: FileQuestion,
  },
  {
    title: "Paket Ujian",
    href: "/admin/paket-ujian",
    icon: Layers,
  },
  {
    title: "Manajemen Pengguna",
    href: "/admin/pengguna",
    icon: Users,
  },
  {
    title: "Editor Materi",
    href: "/admin/materi",
    icon: BookOpen,
  },
  {
    title: "Log Audit Sistem",
    href: "/admin/audit",
    icon: ShieldAlert,
  },
];

export function AdminSidebar({ adminName, adminEmail }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 text-slate-100 flex flex-col shrink-0 min-h-screen">
      {/* 1. Header Sidebar */}
      <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-800">
        <div className="relative h-9 w-9 rounded-lg overflow-hidden shrink-0 shadow-xs">
          <Image
            src="/logo.png"
            alt="Logo Admin Console"
            width={36}
            height={36}
            style={{ width: "auto", height: "auto" }}
            className="max-h-9 max-w-9 object-contain"
          />
        </div>
        <div className="min-w-0">
          <span className="font-bold text-sm tracking-tight text-white block truncate">
            Admin Console
          </span>
          <span className="text-[11px] text-amber-400/90 font-medium block">
            CPNS SKD Simulation
          </span>
        </div>
      </div>

      {/* 2. Menu Navigasi Utama */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          Navigasi Utama
        </div>
        {adminNavItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} prefetch={true}>
              <div
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? "bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-amber-400" : "text-slate-400"}`} />
                <span className="truncate">{item.title}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* 3. Footer Profil & Tombol Keluar */}
      <div className="p-3 border-t border-slate-800 space-y-2">
        <div className="px-3 py-2 bg-slate-900/80 rounded-lg border border-slate-800 text-xs">
          <p className="font-semibold text-white truncate">{adminName}</p>
          <p className="text-[11px] text-slate-400 truncate">{adminEmail}</p>
        </div>

        <form action={handleLogoutForm}>
          <Button
            type="submit"
            variant="ghost"
            size="sm"
            className="w-full justify-start text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 h-9 px-3"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Keluar dari Admin
          </Button>
        </form>
      </div>
    </aside>
  );
}
