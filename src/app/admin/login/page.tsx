"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "@/lib/actions/auth";
import { Shield, AlertCircle, Loader2 } from "lucide-react";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-gelap-teks-2";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginAction({ email, password });
      if (!res.success) {
        setError(res.error ?? "Kredensial administrator tidak valid.");
        setLoading(false);
        return;
      }

      if (res.data?.role !== "ADMIN") {
        setError("Akses ditolak. Akun ini tidak memiliki hak akses administrator.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Terjadi gangguan koneksi ke server.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-kertas-gelap-latar px-4 py-12 text-kertas-gelap-teks sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-1 text-center">
          <Shield className="mb-2 h-5 w-5 text-kertas-gelap-teks-2" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-base font-medium text-kertas-gelap-teks">Simulasi CPNS</p>
          <p className="text-sm text-kertas-gelap-redup">Portal administrasi</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-kertas-gelap-kartu">
          <div className="space-y-1 p-6 pb-4 text-center">
            <h1 className="text-xl font-medium text-kertas-gelap-teks">Otorisasi administrator</h1>
            <p className="text-sm text-kertas-gelap-redup">
              Pintu masuk khusus pengelola bank soal dan paket ujian
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 px-6 pb-6">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-[10px] border border-white/10 bg-white/[0.03] p-3 text-sm text-kertas-gelap-gagal"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="text-sm text-kertas-gelap-teks-2">
                  Email administrator
                </label>
                <input
                  id="admin-email"
                  type="email"
                  placeholder="admin@simulasicpns.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  autoComplete="email"
                  className={`h-11 w-full rounded-[10px] border border-white/10 bg-kertas-gelap-naik px-3 text-sm text-kertas-gelap-teks placeholder:text-kertas-gelap-redup transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="text-sm text-kertas-gelap-teks-2">
                  Kata sandi
                </label>
                <input
                  id="admin-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  autoComplete="current-password"
                  className={`h-11 w-full rounded-[10px] border border-white/10 bg-kertas-gelap-naik px-3 text-sm text-kertas-gelap-teks placeholder:text-kertas-gelap-redup transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
                />
              </div>
            </div>

            <div className="space-y-4">
              <button
                type="submit"
                disabled={loading}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-kertas-gelap-teks text-sm font-medium text-kertas-gelap transition-colors duration-150 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                    Mengotentikasi
                  </>
                ) : (
                  "Masuk sebagai administrator"
                )}
              </button>

              <p className="text-center text-sm text-kertas-gelap-redup">
                Bukan pengelola platform?{" "}
                <Link
                  href="/login"
                  className={`rounded-sm text-kertas-gelap-teks underline underline-offset-4 transition-colors duration-150 hover:text-white ${FOCUS_RING}`}
                >
                  Kembali ke portal peserta
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
