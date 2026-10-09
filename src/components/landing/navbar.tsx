"use client";

import * as React from "react";
import Link from "next/link";
import { Award, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
            <Award className="h-5 w-5 text-teal-400" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Simulasi CPNS SKD
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#kompetensi"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Materi Ujian
          </Link>
          <Link
            href="#pratinjau"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Tampilan CAT
          </Link>
          <Link
            href="#alur"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Alur Simulasi
          </Link>
          <Link
            href="#faq"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Tanya Jawab
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            Masuk
          </Link>
          <Link href="/register">
            <Button size="sm" className="font-medium shadow-xs">
              Mulai Latihan
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          aria-expanded={mobileMenuOpen}
          aria-label="Buka menu navigasi"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2.5">
            <Link
              href="#kompetensi"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 py-1.5"
            >
              Materi Ujian
            </Link>
            <Link
              href="#pratinjau"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 py-1.5"
            >
              Tampilan CAT
            </Link>
            <Link
              href="#alur"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 py-1.5"
            >
              Alur Simulasi
            </Link>
            <Link
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-700 py-1.5"
            >
              Tanya Jawab
            </Link>
          </nav>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full"
            >
              <Button className="w-full font-medium">Mulai Latihan</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
