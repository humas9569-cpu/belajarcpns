import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UserTable, UserRowItem } from "@/components/admin/user-table";
import { adminPageSubtitle, adminPageTitle } from "@/components/admin/admin-styles";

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
      <div>
        <h1 className={adminPageTitle}>Manajemen pengguna</h1>
        <p className={adminPageSubtitle}>
          Daftar akun peserta dan administrator, status aksesnya, dan jumlah sesi ujian yang selesai
        </p>
      </div>

      {/* Tabel Pengguna */}
      <UserTable users={formattedUsers} currentAdminId={admin.id} />
    </div>
  );
}
