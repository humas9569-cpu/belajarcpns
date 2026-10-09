import { getCurrentUser } from "@/lib/auth";
import { AdminShell } from "@/components/layout/admin-shell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  // Jika bukan halaman login admin dan user bukan admin, AdminShell & middleware akan menangani pengalihan
  return (
    <AdminShell admin={user && user.role === "ADMIN" ? user : null}>
      {children}
    </AdminShell>
  );
}
