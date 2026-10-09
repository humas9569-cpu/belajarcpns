import Link from "next/link";
import { formatDateId } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Eye } from "lucide-react";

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
  if (attempts.length === 0) return null;

  return (
    <Card className="border border-slate-200/90 shadow-2xs">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-lg font-bold text-slate-900">
            Riwayat Ujian Terkini
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Sesi simulasi yang telah Anda selesaikan baru-baru ini
          </CardDescription>
        </div>
        <Link href="/dashboard/riwayat">
          <Button variant="ghost" size="sm" className="text-xs text-slate-600 hover:text-slate-900">
            Lihat Semua
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-y border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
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
                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 truncate max-w-xs">
                    {item.packageTitle}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">
                    {formatDateId(item.completedAt)}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono font-medium">
                    {item.twkScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono font-medium">
                    {item.tiuScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono font-medium">
                    {item.tkpScore}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono font-bold text-slate-900">
                    {item.totalScore}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <Badge variant={item.isPassed ? "success" : "destructive"}>
                      {item.isPassed ? "LULUS" : "TIDAK LULUS"}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <Link href={`/dashboard/hasil/${item.id}`}>
                      <Button size="sm" variant="outline" className="h-8 px-2.5 text-xs">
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
