"use client";

import * as React from "react";
import Link from "next/link";
import { forgotPasswordAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [devToken, setDevToken] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setDevToken(null);
    setLoading(true);

    try {
      const res = await forgotPasswordAction({ email });
      if (!res.success) {
        setError(res.error ?? "Permintaan gagal diproses.");
        setLoading(false);
        return;
      }

      setSuccess(res.message ?? "Tautan pemulihan kata sandi telah diproses.");
      if (res.data?.token) {
        setDevToken(res.data.token);
      }
      setLoading(false);
    } catch {
      setError("Terjadi gangguan koneksi jaringan.");
      setLoading(false);
    }
  };

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-card bg-white p-2 sm:p-3">
      <CardHeader className="space-y-1.5 text-center pb-4">
        <CardTitle className="text-2xl font-extrabold tracking-tight text-slate-900">
          Lupa Kata Sandi
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-slate-500">
          Masukkan email terdaftar untuk menerima instruksi pembuatan sandi baru
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 pt-0">
          {error && (
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs sm:text-sm text-rose-800 shadow-2xs">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-800 shadow-2xs">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{success}</span>
              </div>
              {devToken && (
                <div className="mt-2 rounded-xl border border-emerald-300 bg-white p-3.5 text-xs text-slate-800 shadow-2xs">
                  <p className="font-semibold text-emerald-700 mb-1">Mode Simulasi Pengujian Dev:</p>
                  <p className="text-slate-600 mb-2">Token reset dibuat otomatis:</p>
                  <Link
                    href={`/reset-password?token=${devToken}`}
                    className="inline-flex items-center font-semibold text-teal-700 underline hover:text-teal-800"
                  >
                    Buka formulir reset sandi sekarang &rarr;
                  </Link>
                </div>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Alamat Email Terdaftar
            </label>
            <Input
              id="email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              autoComplete="email"
              className="rounded-xl h-11 border-slate-200/90 focus-ring"
            />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-4 pt-2">
          <Button
            type="submit"
            className="w-full h-11 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-subtle text-sm"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memproses Permintaan...
              </>
            ) : (
              "Kirim Tautan Pemulihan"
            )}
          </Button>

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke halaman masuk
          </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
