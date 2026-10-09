import Link from "next/link";
import { formatDateId } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Eye, FileSpreadsheet } from "lucide-react";

export interface RecentAttemptItem {
  id: string;
  packageTitle: string;
  completedAt: Date | string;
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassed: boolean;
}

interface RecentAttemptsProps {
  attempts: RecentAttemptItem[];
}

export function RecentAttempts({ attempts }: RecentAttemptsProps) {
  if (attempts.length === 0) {
    return (
      <Card className="border border-slate-200/90 rounded-2xl shadow-subtle bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-bold text-slate-900">
            Riwayat Ujian Terkini
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Sesi simulasi yang telah Anda selesaikan baru-baru ini
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center p-8 space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center border border-slate-200/80 shadow-subtle">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-slate-800">Belum Ada Riwayat Pengerjaan</p>
          <p className="text-xs text-slate-500 max-w-sm">
            Anda belum menyelesaikan sesi ujian simulasi. Pilih salah satu paket SKD untuk menguji kesiapan Anda.
          </p>
          <Link href="/dashboard/ujian" className="pt-1">
            <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-subtle px-4 text-xs font-semibold">
              Mulai Ujian Sekarang
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-250 bg-white overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-base font-bold text-slate-900">
            Riwayat Ujian Terkini
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Sesi simulasi yang telah Anda selesaikan baru-baru ini
          </CardDescription>
        </div>
        <Link href="/dashboard/riwayat">
          <Button variant="ghost" size="sm" className="text-xs text-slate-600 hover:text-slate-900 rounded-xl">
            Lihat Semua
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/90 border-y border-slate-200/80 text-slate-600 uppercase tracking-wider font-semibold text-2xs">
              <tr>
                <th className="px-5 py-3">Paket Ujian</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3 text-center">TWK</th>
                <th className="px-4 py-3 text-center">TIU</th>
                <th className="px-4 py-3 text-center">TKP</th>
                <th className="px-4 py-3 text-center">Total Skor</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {attempts.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 truncate max-w-xs">
                    {item.packageTitle}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">
                    {formatDateId(item.completedAt)}
                  </td>
                  <td className="px-4 py-3.5 text-center font-tabular font-medium">
                    {item.twkScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-tabular font-medium">
                    {item.tiuScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-tabular font-medium">
                    {item.tkpScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-tabular font-bold text-slate-900">
                    {item.totalScore}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-2xs font-bold tracking-wider uppercase ${
                        item.isPassed
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                      }`}
                    >
                      {item.isPassed ? "LULUS PG" : "TIDAK LULUS"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <Link href={`/dashboard/hasil/${item.id}`}>
                      <Button size="sm" variant="outline" className="h-8 px-3 text-xs rounded-xl border-slate-200 hover:bg-slate-50 hover:text-slate-900">
                        <Eye className="mr-1.5 h-3.5 w-3.5 text-slate-500" />
                        Pembahasan
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
