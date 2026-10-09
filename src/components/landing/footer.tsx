import Link from "next/link";
import Image from "next/image";
import { ShieldAlert } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-400 py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4 pb-12 border-b border-slate-800">
          {/* Brand & Value */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-xs">
                <Image
                  src="/logo.png"
                  alt="Logo Simulasi CPNS SKD"
                  width={32}
                  height={32}
                  style={{ width: "auto", height: "auto" }}
                  className="max-h-8 max-w-8 object-contain"
                />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Simulasi CPNS SKD
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Platform latihan mandiri berbasis web untuk persiapan Seleksi Kompetensi Dasar (SKD) Calon Pegawai Negeri Sipil dengan sistem CAT berstandar resmi.
            </p>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#kompetensi" className="hover:text-white transition-colors">
                  Materi TWK, TIU, TKP
                </a>
              </li>
              <li>
                <a href="#pratinjau" className="hover:text-white transition-colors">
                  Tampilan Antarmuka CAT
                </a>
              </li>
              <li>
                <a href="#alur" className="hover:text-white transition-colors">
                  Alur Pengerjaan Ujian
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Tanya Jawab (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Akses Masuk */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Akses Pengguna
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Masuk Akun Peserta
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Pendaftaran Akun Baru
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-amber-400 hover:text-amber-300 transition-colors">
                  Portal Administrator
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Hukum Penting (FR-LANDING-002) */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-start gap-2 max-w-2xl">
            <ShieldAlert className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Penafian Resmi (Disclaimer):</strong> Platform ini merupakan sarana simulasi edukatif independen untuk kebutuhan latihan mandiri calon peserta seleksi. Platform ini sama sekali tidak berafiliasi dengan Badan Kepegawaian Negara (BKN), Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (KemenPANRB), maupun instansi pemerintah Republik Indonesia. Tidak ada jaminan kelulusan resmi seleksi CPNS yang dijanjikan.
            </p>
          </div>
          <p className="shrink-0 text-slate-500">
            © {new Date().getFullYear()} Simulasi CPNS SKD.
          </p>
        </div>
      </div>
    </footer>
  );
}
