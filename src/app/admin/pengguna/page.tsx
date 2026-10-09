import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UserTable, UserRowItem } from "@/components/admin/user-table";
import { Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPenggunaPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const users = await prisma.user.findMany({
    include: {
      _count: {
        select: {
          examAttempts: {
            where: { isCompleted: true },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const formattedUsers: UserRowItem[] = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    isSuspended: u.isSuspended,
    createdAt: u.createdAt.toISOString(),
    totalAttempts: u._count.examAttempts,
  }));

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Manajemen Pengguna
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Daftar akun peserta dan administrator terdaftar beserta status akses dan riwayat aktivitas
        </p>
      </div>

      {/* Tabel Pengguna */}
      <UserTable users={formattedUsers} currentAdminId={admin.id} />
    </div>
  );
}
