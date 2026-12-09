"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-kertas-garis bg-kertas/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg">
            <Image
              src="/logo.png"
              alt="Logo Simulasi CPNS SKD"
              width={36}
              height={36}
              style={{ width: "auto", height: "auto" }}
              className="max-h-9 max-w-9 object-contain"
              priority
            />
          </div>
          <span className="text-[17px] font-medium text-kertas-tinta">
            Simulasi CPNS SKD
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#kompetensi"
            className="text-sm text-kertas-tinta-2 transition-colors hover:text-kertas-tinta"
          >
            Materi ujian
          </Link>
          <Link
            href="#pratinjau"
            className="text-sm text-kertas-tinta-2 transition-colors hover:text-kertas-tinta"
          >
            Tampilan CAT
          </Link>
          <Link
            href="#alur"
            className="text-sm text-kertas-tinta-2 transition-colors hover:text-kertas-tinta"
          >
            Alur simulasi
          </Link>
          <Link
            href="#faq"
            className="text-sm text-kertas-tinta-2 transition-colors hover:text-kertas-tinta"
          >
            Tanya jawab
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm text-kertas-tinta-2 transition-colors hover:text-kertas-tinta"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="inline-flex h-9 items-center rounded-lg bg-kertas-tinta px-4 text-sm font-medium text-kertas transition-colors hover:bg-[#34322c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
          >
            Mulai latihan
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-kertas-tinta transition-colors hover:bg-kertas-naik md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Buka menu navigasi"
        >
          {mobileMenuOpen ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="space-y-3 border-b border-kertas-garis bg-kertas px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="#kompetensi"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm text-kertas-tinta"
            >
              Materi ujian
            </Link>
            <Link
              href="#pratinjau"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm text-kertas-tinta"
            >
              Tampilan CAT
            </Link>
            <Link
              href="#alur"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm text-kertas-tinta"
            >
              Alur simulasi
            </Link>
            <Link
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm text-kertas-tinta"
            >
              Tanya jawab
            </Link>
          </nav>
          <div className="flex flex-col gap-2 border-t border-kertas-garis pt-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full rounded-lg border border-kertas-garis py-2 text-center text-sm text-kertas-tinta"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-kertas-tinta text-sm font-medium text-kertas"
            >
              Mulai latihan
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
