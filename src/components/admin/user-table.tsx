"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toggleUserSuspendAction } from "@/lib/actions/admin";
import { Search, ShieldAlert, ShieldCheck, UserX, UserCheck, Loader2 } from "lucide-react";

export interface UserRowItem {
  id: string;
  name: string;
  email: string;
  role: string;
  isSuspended: boolean;
  createdAt: string;
  totalAttempts: number;
}

interface UserTableProps {
  users: UserRowItem[];
  currentAdminId: string;
}

export function UserTable({ users, currentAdminId }: UserTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [loadingId, setLoadingId] = React.useState<string | null>(null);

  const filteredUsers = users.filter((u) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  const handleToggleSuspend = async (userId: string, currentSuspended: boolean) => {
    setLoadingId(userId);
    const res = await toggleUserSuspendAction(userId, !currentSuspended);
    if (!res.success) {
      alert(res.error || "Gagal mengubah status penangguhan akun.");
    }
    setLoadingId(null);
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
        <Input
          placeholder="Cari pengguna berdasarkan nama atau email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-9 text-xs bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500"
        />
      </div>

      {/* Tabel Pengguna */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Nama Lengkap</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Peran</th>
                <th className="py-3 px-4">Sesi Ujian</th>
                <th className="py-3 px-4">Terdaftar Sejak</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    Tidak ada pengguna ditemukan.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isSelf = u.id === currentAdminId;
                  const isLoading = loadingId === u.id;

                  return (
                    <tr key={u.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-4 font-medium text-white">{u.name}</td>
                      <td className="py-3 px-4 text-slate-400">{u.email}</td>
                      <td className="py-3 px-4">
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${
                            u.role === "ADMIN"
                              ? "border-amber-500/40 text-amber-400 bg-amber-500/10"
                              : "border-slate-700 text-slate-400 bg-slate-900"
                          }`}
                        >
                          {u.role}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 font-mono">{u.totalAttempts} Sesi</td>
                      <td className="py-3 px-4 text-slate-400">
                        {new Date(u.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-3 px-4">
                        {u.isSuspended ? (
                          <Badge className="bg-rose-950 text-rose-400 border border-rose-800 text-[10px]">
                            Ditangguhkan
                          </Badge>
                        ) : (
                          <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]">
                            Aktif
                          </Badge>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isSelf ? (
                          <span className="text-[11px] text-slate-500 italic">Akun Anda</span>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isLoading}
                            onClick={() => handleToggleSuspend(u.id, u.isSuspended)}
                            className={`h-7 px-2.5 text-[11px] font-medium border ${
                              u.isSuspended
                                ? "border-emerald-600/40 text-emerald-400 hover:bg-emerald-950/40"
                                : "border-rose-600/40 text-rose-400 hover:bg-rose-950/40"
                            }`}
                          >
                            {isLoading ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : u.isSuspended ? (
                              <>
                                <UserCheck className="mr-1 h-3 w-3" />
                                Pulihkan
                              </>
                            ) : (
                              <>
                                <UserX className="mr-1 h-3 w-3" />
                                Tangguhkan
                              </>
                            )}
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
