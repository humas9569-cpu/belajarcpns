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
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { handleLogoutForm } from "@/lib/actions/auth";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface AdminSidebarProps {
  adminName: string;
  adminEmail: string;
}

const adminNavItems = [
  { title: "Ringkasan", href: "/admin", icon: LayoutDashboard },
  { title: "Bank soal", href: "/admin/soal", icon: FileQuestion },
  { title: "Paket ujian", href: "/admin/paket-ujian", icon: Layers },
  { title: "Pengguna", href: "/admin/pengguna", icon: Users },
  { title: "Materi", href: "/admin/materi", icon: BookOpen },
  { title: "Audit log", href: "/admin/audit", icon: ShieldAlert },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-gelap-teks-2";

function Brand() {
  return (
    <>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg">
        <Image
          src="/logo.png"
          alt="Logo Simulasi CPNS"
          width={36}
          height={36}
          style={{ width: "auto", height: "auto" }}
          className="max-h-9 max-w-9 object-contain"
        />
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium text-kertas-gelap-teks">Simulasi CPNS</span>
        <span className="text-xs text-kertas-gelap-redup">Panel admin</span>
      </div>
    </>
  );
}

function AdminNavContent({
  adminName,
  adminEmail,
  isActive,
  onNavigate,
}: AdminSidebarProps & { isActive: (href: string) => boolean; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-kertas-gelap-dasar text-kertas-gelap-teks">
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-4">
        <Brand />
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3" aria-label="Navigasi admin">
        {adminNavItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150",
                focusRing,
                active
                  ? "bg-kertas-gelap-naik text-kertas-gelap-teks shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-kertas-gelap-teks-2 hover:bg-white/[0.04] hover:text-kertas-gelap-teks"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
              <span className="truncate">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-3">
        <div className="rounded-lg border border-white/10 px-3 py-2.5">
          <p className="truncate text-sm text-kertas-gelap-teks">{adminName}</p>
          <p className="truncate text-xs text-kertas-gelap-redup">{adminEmail}</p>
        </div>

        <form action={handleLogoutForm}>
          <button
            type="submit"
            className={cn(
              "flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm text-kertas-gelap-redup transition-colors duration-150 hover:bg-white/[0.04] hover:text-kertas-gelap-gagal",
              focusRing
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
            Keluar
          </button>
        </form>
      </div>
    </div>
  );
}

export function AdminSidebar({ adminName, adminEmail }: AdminSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop: sidebar menempel agar menu tidak ikut tergulung bersama konten */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 md:block">
        <AdminNavContent adminName={adminName} adminEmail={adminEmail} isActive={isActive} />
      </aside>

      {/* Layar sempit: bilah atas ringkas + laci navigasi, agar konten tidak terjepit sidebar 256px */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-kertas-gelap-dasar px-4 md:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <Brand />
        </div>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Buka navigasi admin"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg text-kertas-gelap-teks-2 transition-colors duration-150 hover:bg-white/[0.04] hover:text-kertas-gelap-teks",
                focusRing
              )}
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-r border-white/10 bg-kertas-gelap-dasar p-0">
            <SheetTitle className="sr-only">Navigasi admin</SheetTitle>
            <AdminNavContent
              adminName={adminName}
              adminEmail={adminEmail}
              isActive={isActive}
              onNavigate={() => setMobileOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
