import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { QuestionForm } from "@/components/admin/question-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TambahSoalPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-slate-800">
        <Link href="/admin/soal">
          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white -ml-2 mb-2 text-xs">
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
            Kembali ke Bank Soal
          </Button>
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Tambah Butir Soal Baru
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Lengkapi konten butir soal, opsi jawaban, gambar figural/diagram, serta penjelasan mendalam
        </p>
      </div>

      <QuestionForm />
    </div>
  );
}
