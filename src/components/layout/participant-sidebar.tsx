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
    title: "Ringkasan",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Ujian",
    href: "/dashboard/ujian",
    icon: GraduationCap,
  },
  {
    title: "Riwayat",
    href: "/dashboard/riwayat",
    icon: History,
  },
  {
    title: "Materi",
    href: "/dashboard/materi",
    icon: BookOpen,
  },
  {
    title: "Profil",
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

  React.useEffect(() => {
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
    const focusRing =
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu";

    return (
      <TooltipProvider delayDuration={100}>
        <div className="flex h-full flex-col justify-between bg-kertas-gelap text-kertas-gelap-teks select-none">
          {/* Bagian Atas: Brand & Toggle */}
          <div>
            <div
              className={cn(
                "flex h-16 items-center border-b border-white/10 px-4",
                isIconOnly ? "justify-center" : "justify-between"
              )}
            >
              <Link
                href="/dashboard"
                className={cn("flex items-center gap-2.5 overflow-hidden rounded-lg", focusRing)}
              >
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
                {!isIconOnly && (
                  <div className="flex flex-col truncate">
                    <span className="text-sm font-medium text-kertas-gelap-teks">
                      Simulasi CPNS
                    </span>
                    <span className="text-xs text-kertas-gelap-redup">
                      Ruang latihan
                    </span>
                  </div>
                )}
              </Link>

              {!isMobile && (
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-kertas-gelap-teks-2 transition-colors duration-150 hover:bg-kertas-gelap-naik hover:text-kertas-gelap-teks",
                    focusRing,
                    isIconOnly && "hidden"
                  )}
                  aria-label={collapsed ? "Perluas menu" : "Ciutkan menu"}
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Menu Navigasi Utama */}
            <nav className="space-y-0.5 p-3" aria-label="Navigasi peserta">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                const itemState = active
                  ? "bg-kertas-gelap-naik text-kertas-gelap-teks shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-kertas-gelap-teks-2 hover:bg-kertas-gelap-naik/60 hover:text-kertas-gelap-teks";

                if (isIconOnly) {
                  return (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.href}
                          prefetch={true}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "mx-auto flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-150",
                            focusRing,
                            itemState
                          )}
                        >
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                          <span className="sr-only">{item.title}</span>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent
                        side="right"
                        className="border-white/10 bg-kertas-gelap-naik text-xs text-kertas-gelap-teks"
                      >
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
                    aria-current={active ? "page" : undefined}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={cn(
                      "flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150",
                      focusRing,
                      itemState
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
                    <span className="truncate">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bagian Bawah: Profil Mini, Toggle Uncollapse, & Keluar */}
          <div className="border-t border-white/10 p-3">
            {isIconOnly ? (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-kertas-gelap-teks-2 transition-colors duration-150 hover:bg-kertas-gelap-naik hover:text-kertas-gelap-teks",
                    focusRing
                  )}
                  aria-label="Perluas menu"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <form action={handleLogoutForm} className="w-full">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="submit"
                        className={cn(
                          "mx-auto flex h-9 w-9 items-center justify-center rounded-lg text-kertas-gelap-redup transition-colors duration-150 hover:bg-kertas-gelap-naik hover:text-[#e0a090]",
                          focusRing
                        )}
                      >
                        <LogOut className="h-[18px] w-[18px]" strokeWidth={1.5} />
                        <span className="sr-only">Keluar</span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      className="border-white/10 bg-kertas-gelap-naik text-xs text-kertas-gelap-teks"
                    >
                      Keluar
                    </TooltipContent>
                  </Tooltip>
                </form>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 p-2.5">
                  <div
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-kertas-gelap-naik text-sm font-medium text-kertas-gelap-teks"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm text-kertas-gelap-teks">
                      {user.name}
                    </span>
                    <span className="truncate text-xs text-kertas-gelap-redup">
                      {user.email}
                    </span>
                  </div>
                </div>

                <form action={handleLogoutForm} className="w-full">
                  <button
                    type="submit"
                    className={cn(
                      "flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm text-kertas-gelap-redup transition-colors duration-150 hover:bg-kertas-gelap-naik hover:text-[#e0a090]",
                      focusRing
                    )}
                  >
                    <LogOut className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
                    Keluar
                  </button>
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
          "hidden md:block shrink-0 transition-[width] duration-250 ease-fluid border-r border-white/10 sticky top-0 h-screen",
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
              className="fixed left-3 top-3 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-kertas-gelap text-kertas-gelap-teks transition-colors duration-150 hover:bg-kertas-gelap-naik focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
              aria-label="Buka navigasi sidebar"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 border-r-0 bg-kertas-gelap">
            <NavContent isMobile={true} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
