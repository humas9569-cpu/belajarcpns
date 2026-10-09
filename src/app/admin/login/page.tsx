"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Shield, AlertCircle, Loader2 } from "lucide-react";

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-white shadow-xs">
            <Shield className="h-5 w-5 text-amber-400" />
            <span className="font-bold text-base tracking-tight">
              Portal Administrasi CPNS
            </span>
          </div>
        </div>

        <Card className="border border-slate-700 bg-slate-800 text-white shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-xl font-bold tracking-tight text-white">
              Otorisasi Administrator
            </CardTitle>
            <CardDescription className="text-slate-400">
              Pintu masuk khusus pengelola bank soal dan paket ujian
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-950/50 p-3 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Email Administrator
                </label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="admin@simulasicpns.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  autoComplete="email"
                  className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-amber-400"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Kata Sandi
                </label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  autoComplete="current-password"
                  className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-amber-400"
                />
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              <Button
                type="submit"
                className="w-full bg-amber-500 text-slate-950 hover:bg-amber-400 font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Mengotentikasi...
                  </>
                ) : (
                  "Masuk sebagai Admin"
                )}
              </Button>

              <p className="text-center text-xs text-slate-400">
                Bukan pengelola platform?{" "}
                <Link
                  href="/login"
                  className="font-medium text-amber-400 underline underline-offset-4 hover:text-amber-300"
                >
                  Kembali ke portal peserta
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
