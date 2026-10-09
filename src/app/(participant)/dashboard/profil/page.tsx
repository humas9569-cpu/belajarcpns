import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ProfileForm } from "@/components/profile/profile-form";
import { User, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Halaman */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Profil & Pengaturan Akun
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Kelola informasi identitas akun peserta dan preferensi keamanan Anda
        </p>
      </div>

      {/* Ringkasan Akun */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-lg shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">{user.name}</h2>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
        </div>

        <Badge variant="outline" className="border-teal-300 text-teal-800 bg-teal-50 text-xs font-semibold px-2.5 py-1">
          <Shield className="mr-1 h-3.5 w-3.5 text-teal-600" />
          Peserta Aktif
        </Badge>
      </div>

      {/* Form Interaktif */}
      <ProfileForm initialName={user.name} email={user.email} />
    </div>
  );
}
