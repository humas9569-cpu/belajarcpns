"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, CheckCircle2, Search, ArrowRight } from "lucide-react";

export interface MaterialItem {
  id: string;
  category: "TWK" | "TIU" | "TKP";
  title: string;
  slug: string;
  readingTimeMinutes: number;
  isCompleted: boolean;
  contentPreview: string;
}

interface MaterialCatalogProps {
  materials: MaterialItem[];
}

export function MaterialCatalog({ materials }: MaterialCatalogProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"ALL" | "TWK" | "TIU" | "TKP">("ALL");
  const [statusFilter, setStatusFilter] = React.useState<"ALL" | "COMPLETED" | "UNREAD">("ALL");

  const filteredMaterials = materials.filter((item) => {
    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchContent = item.contentPreview.toLowerCase().includes(q);
      if (!matchTitle && !matchContent) return false;
    }

    // 2. Kategori
    if (selectedCategory !== "ALL" && item.category !== selectedCategory) {
      return false;
    }

    // 3. Status Baca
    if (statusFilter === "COMPLETED" && !item.isCompleted) return false;
    if (statusFilter === "UNREAD" && item.isCompleted) return false;

    return true;
  });

  const getCategoryClass = (cat: string) => {
    switch (cat) {
      case "TWK":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "TIU":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "TKP":
        return "bg-teal-50 text-teal-700 border-teal-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Baris Pencarian & Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Input Pencarian */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari materi berdasarkan topik atau kata kunci..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-xs sm:text-sm bg-slate-50 border-slate-200"
          />
        </div>

        {/* Filter Kategori */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 text-xs shrink-0">
          {(["ALL", "TWK", "TIU", "TKP"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat === "ALL" ? "Semua Rumpun" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Kartu Materi */}
      {filteredMaterials.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
          <h2 className="mt-4 text-base font-semibold text-slate-800">
            Materi Tidak Ditemukan
          </h2>
          <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
            Tidak ada modul belajar yang sesuai dengan kueri pencarian atau filter Anda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMaterials.map((mat) => (
            <Card
              key={mat.id}
              className="flex flex-col justify-between border-slate-200 hover:border-slate-300 transition-colors bg-white shadow-xs"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="outline" className={`text-xs font-medium ${getCategoryClass(mat.category)}`}>
                    {mat.category}
                  </Badge>

                  {mat.isCompleted ? (
                    <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                      <CheckCircle2 className="mr-1 h-3 w-3 text-emerald-600" />
                      Selesai
                    </Badge>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-medium">Belum Dibaca</span>
                  )}
                </div>

                <CardTitle className="text-base font-semibold text-slate-900 leading-snug line-clamp-2">
                  {mat.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {mat.contentPreview}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Estimasi baca: {mat.readingTimeMinutes} menit</span>
                </div>
              </CardContent>

              <CardFooter className="pt-3 border-t border-slate-100">
                <Link href={`/dashboard/materi/${mat.slug}`} className="w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                  >
                    Baca Modul
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
