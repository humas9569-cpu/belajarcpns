"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { toggleUserSuspendAction } from "@/lib/actions/admin";
import { Search, UserX, UserCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  adminButtonGhost,
  adminCard,
  adminInput,
  adminTable,
  adminTd,
  adminTh,
  adminTr,
} from "@/components/admin/admin-styles";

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

const roleLabel = (role: string) => (role === "ADMIN" ? "Admin" : "Peserta");

const formatTanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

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

  const renderAction = (u: UserRowItem) => {
    if (u.id === currentAdminId) {
      return <span className="text-xs text-kertas-gelap-redup">Akun Anda</span>;
    }

    const isLoading = loadingId === u.id;
    const Icon = u.isSuspended ? UserCheck : UserX;

    return (
      <button
        type="button"
        disabled={isLoading}
        onClick={() => handleToggleSuspend(u.id, u.isSuspended)}
        className={cn(
          adminButtonGhost,
          u.isSuspended ? "text-kertas-gelap-lulus" : "text-kertas-gelap-gagal",
        )}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {u.isSuspended ? "Pulihkan" : "Tangguhkan"}
          </>
        )}
      </button>
    );
  };

  const emptyMessage =
    users.length === 0
      ? "Belum ada pengguna terdaftar."
      : "Tidak ada pengguna yang cocok dengan pencarian. Coba nama atau email lain.";

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-kertas-gelap-redup"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Cari pengguna"
          placeholder="Cari nama atau email pengguna"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={cn(adminInput, "h-9 pl-9")}
        />
      </div>

      <div className={cn(adminCard, "overflow-hidden")}>
        {filteredUsers.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-kertas-gelap-teks-2">{emptyMessage}</p>
        ) : (
          <>
            <table className={cn(adminTable, "hidden md:table")}>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className={adminTh}>Nama lengkap</th>
                  <th scope="col" className={adminTh}>Email</th>
                  <th scope="col" className={adminTh}>Peran</th>
                  <th scope="col" className={adminTh}>Sesi ujian</th>
                  <th scope="col" className={adminTh}>Terdaftar sejak</th>
                  <th scope="col" className={adminTh}>Status</th>
                  <th scope="col" className={cn(adminTh, "text-right")}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} className={adminTr}>
                    <td className={cn(adminTd, "font-medium text-kertas-gelap-teks")}>{u.name}</td>
                    <td className={cn(adminTd, "break-all text-kertas-gelap-teks-2")}>{u.email}</td>
                    <td className={cn(adminTd, "text-kertas-gelap-teks-2")}>{roleLabel(u.role)}</td>
                    <td className={cn(adminTd, "font-mono tabular-nums text-kertas-gelap-teks-2")}>
                      {u.totalAttempts} sesi
                    </td>
                    <td className={cn(adminTd, "whitespace-nowrap font-mono tabular-nums text-kertas-gelap-teks-2")}>
                      {formatTanggal(u.createdAt)}
                    </td>
                    <td className={cn(adminTd, "text-kertas-gelap-teks-2", u.isSuspended && "text-kertas-gelap-gagal")}>
                      {u.isSuspended ? "Ditangguhkan" : "Aktif"}
                    </td>
                    <td className={cn(adminTd, "text-right")}>{renderAction(u)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="divide-y divide-white/[0.06] md:hidden">
              {filteredUsers.map((u) => (
                <li key={u.id} className="space-y-3 p-4">
                  <div className="min-w-0">
                    <p className="break-words font-medium text-kertas-gelap-teks">{u.name}</p>
                    <p className="mt-0.5 break-all text-xs text-kertas-gelap-teks-2">{u.email}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-kertas-gelap-teks-2">
                    <span>{roleLabel(u.role)}</span>
                    <span className="font-mono tabular-nums">{u.totalAttempts} sesi</span>
                    <span className="font-mono tabular-nums">Terdaftar {formatTanggal(u.createdAt)}</span>
                    <span className={cn(u.isSuspended && "text-kertas-gelap-gagal")}>
                      {u.isSuspended ? "Ditangguhkan" : "Aktif"}
                    </span>
                  </div>
                  <div className="flex justify-end">{renderAction(u)}</div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
