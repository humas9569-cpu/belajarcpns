"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { updateProfileAction, changePasswordAction } from "@/lib/actions/auth";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ProfileFormProps {
  initialName: string;
  email: string;
}

export function ProfileForm({ initialName, email }: ProfileFormProps) {
  // 1. State Edit Nama
  const [name, setName] = React.useState(initialName);
  const [nameLoading, setNameLoading] = React.useState(false);
  const [nameStatus, setNameStatus] = React.useState<{ success?: boolean; message?: string } | null>(null);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setNameLoading(true);
    setNameStatus(null);

    const res = await updateProfileAction({ name });
    if (res.success) {
      setNameStatus({ success: true, message: res.message || "Nama berhasil diperbarui." });
    } else {
      setNameStatus({ success: false, message: res.error || "Gagal memperbarui nama." });
    }
    setNameLoading(false);
  };

  // 2. State Ganti Sandi
  const [oldPassword, setOldPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [pwdLoading, setPwdLoading] = React.useState(false);
  const [pwdStatus, setPwdStatus] = React.useState<{ success?: boolean; message?: string } | null>(null);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdStatus(null);

    if (newPassword !== confirmPassword) {
      setPwdStatus({ success: false, message: "Konfirmasi kata sandi baru tidak cocok." });
      return;
    }

    setPwdLoading(true);
    const res = await changePasswordAction({ oldPassword, newPassword });
    if (res.success) {
      setPwdStatus({ success: true, message: res.message || "Kata sandi berhasil diperbarui." });
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setPwdStatus({ success: false, message: res.error || "Gagal mengganti kata sandi." });
    }
    setPwdLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Kartu Profil Dasar */}
      <Card className="border-slate-200 bg-white shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-bold text-slate-900">Informasi Pribadi</CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Perbarui data diri dan nama lengkap yang tertera pada sertifikat latihan Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpdateName} className="space-y-4 max-w-lg">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Alamat Email</label>
              <Input value={email} disabled className="bg-slate-100 text-slate-500 text-xs sm:text-sm cursor-not-allowed" />
              <p className="text-[11px] text-slate-400">Alamat email terdaftar tidak dapat diubah.</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Nama Lengkap</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-white text-xs sm:text-sm border-slate-200"
              />
            </div>

            {nameStatus && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  nameStatus.success
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {nameStatus.success ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{nameStatus.message}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={nameLoading}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs h-9 px-4"
            >
              {nameLoading ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                "Simpan Perubahan Nama"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Kartu Ganti Kata Sandi */}
      <Card className="border-slate-200 bg-white shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-bold text-slate-900">Keamanan & Kata Sandi</CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Pastikan kata sandi Anda memiliki minimal 8 karakter dan sulit ditebak
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Kata Sandi Saat Ini</label>
              <Input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="bg-white text-xs sm:text-sm border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Kata Sandi Baru</label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
                className="bg-white text-xs sm:text-sm border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Konfirmasi Kata Sandi Baru</label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                className="bg-white text-xs sm:text-sm border-slate-200"
              />
            </div>

            {pwdStatus && (
              <div
                className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
                  pwdStatus.success
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {pwdStatus.success ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{pwdStatus.message}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={pwdLoading}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs h-9 px-4"
            >
              {pwdLoading ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Mengubah...
                </>
              ) : (
                "Perbarui Kata Sandi"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
