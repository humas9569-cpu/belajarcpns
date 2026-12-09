import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { QuestionForm } from "@/components/admin/question-form";
import { adminButtonGhost, adminPageSubtitle, adminPageTitle } from "@/components/admin/admin-styles";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TambahSoalPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <Link href="/admin/soal" className={cn(adminButtonGhost, "-ml-3 mb-2")}>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Kembali ke bank soal
        </Link>
        <h1 className={adminPageTitle}>Tambah butir soal</h1>
        <p className={adminPageSubtitle}>
          Lengkapi teks soal, opsi jawaban, gambar bila ada, dan pembahasan
        </p>
      </div>

      <QuestionForm />
    </div>
  );
}
