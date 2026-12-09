import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import {
  adminCard,
  adminMeta,
  adminPageSubtitle,
  adminPageTitle,
  adminTable,
  adminTd,
  adminTh,
  adminTr,
} from "@/components/admin/admin-styles";

export const dynamic = "force-dynamic";

const formatWaktu = (value: Date) =>
  value.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });

export default async function AdminAuditPage() {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const logs = await prisma.adminAuditLog.findMany({
    include: {
      admin: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className={adminPageTitle}>Log audit keamanan sistem</h1>
        <p className={adminPageSubtitle}>
          Catatan riwayat seluruh tindakan administratif sensitif untuk audit kepatuhan dan integritas data
        </p>
      </div>

      <div className={cn(adminCard, "overflow-hidden")}>
        {logs.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-kertas-gelap-teks-2">
            Belum ada aktivitas admin yang tercatat. Catatan akan muncul setelah ada tindakan administratif.
          </p>
        ) : (
          <>
            <table className={cn(adminTable, "hidden md:table")}>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className={adminTh}>Waktu (WIB)</th>
                  <th scope="col" className={adminTh}>Admin</th>
                  <th scope="col" className={adminTh}>Aksi</th>
                  <th scope="col" className={adminTh}>Target</th>
                  <th scope="col" className={adminTh}>Detail</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className={adminTr}>
                    <td className={cn(adminTd, "whitespace-nowrap font-mono tabular-nums text-kertas-gelap-teks-2")}>
                      {formatWaktu(log.createdAt)}
                    </td>
                    <td className={adminTd}>
                      <p className="font-medium text-kertas-gelap-teks">{log.admin.name}</p>
                      <p className="text-xs text-kertas-gelap-redup">{log.admin.email}</p>
                    </td>
                    <td className={adminTd}>
                      <span className={adminMeta}>{log.action}</span>
                    </td>
                    <td className={cn(adminTd, "font-mono text-xs text-kertas-gelap-teks-2")}>
                      {log.targetEntity}
                    </td>
                    <td className={cn(adminTd, "max-w-md text-kertas-gelap-teks-2")}>
                      {log.details || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="divide-y divide-white/[0.06] md:hidden">
              {logs.map((log) => (
                <li key={log.id} className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <span className={adminMeta}>{formatWaktu(log.createdAt)}</span>
                    <span className={adminMeta}>{log.action}</span>
                  </div>
                  <div>
                    <p className="font-medium text-kertas-gelap-teks">{log.admin.name}</p>
                    <p className="break-all text-xs text-kertas-gelap-redup">{log.admin.email}</p>
                  </div>
                  <p className="break-all font-mono text-xs text-kertas-gelap-teks-2">{log.targetEntity}</p>
                  <p className="text-sm text-kertas-gelap-teks-2">{log.details || "-"}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
