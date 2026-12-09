import Link from "next/link";
import Image from "next/image";
import { ShieldAlert } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-kertas-tinta py-16 text-[#aaa398]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
          {/* Brand & Value */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                <Image
                  src="/logo.png"
                  alt="Logo Simulasi CPNS SKD"
                  width={32}
                  height={32}
                  style={{ width: "auto", height: "auto" }}
                  className="max-h-8 max-w-8 object-contain"
                />
              </div>
              <span className="text-[17px] font-medium text-[#efe9de]">
                Simulasi CPNS SKD
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#aaa398]">
              Latihan mandiri berbasis web untuk persiapan Seleksi Kompetensi Dasar (SKD) CPNS dengan sistem CAT: 110 soal, 100 menit, timer di server.
            </p>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-[#efe9de]">
              Halaman ini
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#kompetensi" className="transition-colors hover:text-[#efe9de]">
                  Materi TWK, TIU, TKP
                </a>
              </li>
              <li>
                <a href="#pratinjau" className="transition-colors hover:text-[#efe9de]">
                  Tampilan CAT
                </a>
              </li>
              <li>
                <a href="#alur" className="transition-colors hover:text-[#efe9de]">
                  Alur simulasi
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-[#efe9de]">
                  Tanya jawab
                </a>
              </li>
            </ul>
          </div>

          {/* Akses Masuk */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-[#efe9de]">
              Akun
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="transition-colors hover:text-[#efe9de]">
                  Masuk
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition-colors hover:text-[#efe9de]">
                  Daftar akun
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-[#8a847a] transition-colors hover:text-[#efe9de]">
                  Masuk sebagai admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Hukum Penting (FR-LANDING-002) */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#8a847a] md:flex-row md:items-center">
          <div className="flex items-start gap-2 max-w-2xl">
            <ShieldAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
            <p className="leading-relaxed">
              <span className="text-[#aaa398]">Penafian:</span> Platform ini merupakan sarana simulasi edukatif independen untuk kebutuhan latihan mandiri calon peserta seleksi. Platform ini sama sekali tidak berafiliasi dengan Badan Kepegawaian Negara (BKN), Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (KemenPANRB), maupun instansi pemerintah Republik Indonesia. Tidak ada jaminan kelulusan resmi seleksi CPNS yang dijanjikan.
            </p>
          </div>
          <p className="shrink-0 font-mono tabular-nums">
            © {new Date().getFullYear()} Simulasi CPNS SKD
          </p>
        </div>
      </div>
    </footer>
  );
}
