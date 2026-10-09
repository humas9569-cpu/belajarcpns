"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  History,
  BookOpen,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { handleLogoutForm } from "@/lib/actions/auth";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Ujian SKD",
    href: "/dashboard/ujian",
    icon: GraduationCap,
  },
  {
    title: "Riwayat Ujian",
    href: "/dashboard/riwayat",
    icon: History,
  },
  {
    title: "Materi Belajar",
    href: "/dashboard/materi",
    icon: BookOpen,
  },
  {
    title: "Profil Peserta",
    href: "/dashboard/profil",
    icon: User,
  },
];

interface ParticipantSidebarProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
}

export function ParticipantSidebar({ user }: ParticipantSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = React.useState<boolean>(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("cpns_sidebar_collapsed");
    if (saved !== null) {
      setCollapsed(saved === "true");
    }
  }, []);

  const toggleCollapsed = () => {
    const nextState = !collapsed;
    setCollapsed(nextState);
    localStorage.setItem("cpns_sidebar_collapsed", String(nextState));
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  // Navigasi Konten
  const NavContent = ({ isMobile = false }: { isMobile?: boolean }) => {
    const isIconOnly = !isMobile && collapsed;

    return (
      <TooltipProvider delayDuration={100}>
        <div className="flex h-full flex-col justify-between bg-slate-900 text-slate-100 select-none">
          {/* Bagian Atas: Brand & Toggle */}
          <div>
            <div
              className={cn(
                "flex h-16 items-center border-b border-slate-800 px-4",
                isIconOnly ? "justify-center" : "justify-between"
              )}
            >
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 overflow-hidden"
              >
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-xs">
                  <Image
                    src="/logo.png"
                    alt="Logo Simulasi CPNS"
                    width={36}
                    height={36}
                    style={{ width: "auto", height: "auto" }}
                    className="max-h-9 max-w-9 object-contain"
                  />
                </div>
                {!isIconOnly && (
                  <div className="flex flex-col truncate">
                    <span className="font-bold text-sm tracking-tight text-white">
                      Simulasi CPNS
                    </span>
                    <span className="text-2xs text-teal-400 font-medium">
                      Portal Peserta CAT
                    </span>
                  </div>
                )}
              </Link>

              {!isMobile && (
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors",
                    isIconOnly && "hidden"
                  )}
                  aria-label={collapsed ? "Perluas menu" : "Ciutkan menu"}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Menu Navigasi Utama */}
            <nav className="space-y-1.5 p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                if (isIconOnly) {
                  return (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.href}
                          prefetch={true}
                          className={cn(
                            "flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 mx-auto",
                            active
                              ? "bg-teal-600 text-white shadow-subtle font-semibold"
                              : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="sr-only">{item.title}</span>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="font-medium text-xs bg-slate-900 text-white border-slate-700 shadow-md">
                        {item.title}
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                      active
                        ? "bg-teal-600 text-white shadow-subtle font-semibold"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="truncate">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bagian Bawah: Profil Mini, Toggle Uncollapse, & Keluar */}
          <div className="border-t border-slate-800/80 p-3">
            {isIconOnly ? (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                  title="Perluas menu sidebar"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <form action={handleLogoutForm} className="w-full">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="submit"
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors mx-auto"
                      >
                        <LogOut className="h-5 w-5" />
                        <span className="sr-only">Keluar</span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="text-xs bg-red-950 border-red-800 text-red-200">
                      Keluar
                    </TooltipContent>
                  </Tooltip>
                </form>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 rounded-xl bg-slate-800/70 p-2.5 border border-slate-700/50">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700/50 text-teal-200 font-bold text-xs uppercase border border-teal-600/30">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="font-semibold text-xs text-white truncate">
                      {user.name}
                    </span>
                    <span className="text-2xs text-slate-400 truncate">
                      {user.email}
                    </span>
                  </div>
                </div>

                <form action={handleLogoutForm} className="w-full">
                  <Button
                    type="submit"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs text-red-400 hover:bg-red-950/30 hover:text-red-300 font-medium h-9 px-3 rounded-xl"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Keluar dari Akun
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </TooltipProvider>
    );
  };

  return (
    <>
      {/* 1. Desktop Sidebar (Sticky Vertikal, Sidebar-Only murni) */}
      <aside
        className={cn(
          "hidden md:block shrink-0 transition-[width] duration-250 ease-fluid border-r border-slate-800 sticky top-0 h-screen",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <NavContent isMobile={false} />
      </aside>

      {/* 2. Mobile Floating Trigger & Sheet Drawer */}
      <div className="md:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="fixed left-3 top-3 z-40 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg border border-slate-700"
              aria-label="Buka navigasi sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 border-r-0 bg-slate-900">
            <NavContent isMobile={true} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
