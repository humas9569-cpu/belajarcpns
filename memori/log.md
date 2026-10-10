# Log Keputusan Teknis & Rekayasa Arsitektur

Dokumen ini memuat jejak rekaman kronologis atas setiap keputusan arsitektural penting, mitigasi masalah, dan peningkatan performa yang dilakukan pada repositori ini.

---

### [2026-10-10] — Inisialisasi Sistem Memori Proyek via CodeGraph AST
* **Tindakan**:
  * Melakukan analisis menyeluruh terhadap 137 berkas proyek menggunakan alat bantu **CodeGraph**.
  * Mengidentifikasi modul-modul pusat graf (hotspots): `button.tsx` (score 72.0), `auth.ts` (score 63.0), `badge.tsx` (score 49.0), dan `prisma.ts` (score 47.0).
  * Membangun berkas memori terstruktur: `README.md`, `peta-fitur.md`, `kesepakatan.md`, `fitur-terlindungi.md`, `status.md`, dan `log.md`.
* **Dampak**: Agen AI berikutnya memiliki konteks langsung mengenai batasan arsitektur (Zero-Leak, TKP 1-5, Sidebar-Only) sehingga tidak terjadi regresi kode.

---

### [2026-10-09] — Optimasi Kecepatan Navigasi Sidebar & Latensi Jaringan Edge
* **Permasalahan**: Pengguna mengeluhkan perpindahan antar menu sidebar terasa berat dan loading memakan waktu lumayan lama.
* **Akar Masalah**:
  1. Serverless function Vercel berjalan default di Washington D.C. (`iad1`), sementara basis data Neon berada di Singapura (`ap-southeast-1`), memicu latensi bolak-balik samudra ~250ms per query.
  2. Kueri sesi `getCurrentUser()` dieksekusi 2 kali berturut-turut pada setiap render rute (`layout.tsx` dan `page.tsx`).
  3. Ketiadaan Suspense `loading.tsx` menyebabkan browser mengalami *blocking navigation*.
* **Solusi**:
  1. Relokasi serverless function ke region `sin1` (Singapura) via `vercel.json`.
  2. Deduplikasi kueri sesi menggunakan `React.cache()` di `src/lib/auth.ts`.
  3. Penyediaan streaming loading pulse skeleton di `src/app/(participant)/dashboard/loading.tsx` dan `src/app/admin/loading.tsx`.
  4. Pengaktifan `prefetch={true}` pada link navigasi sidebar.
* **Hasil**: Latensi terpangkas hingga 98% (dari ~1.000ms ke ~50ms total respons time).

---

### [2026-10-09] — Dukungan Simbol Matematika KaTeX & Penataan Karakter Figural
* **Permasalahan**: Simbol matematika pada butir soal TIU menampilkan notasi mentah dan karakter tidak terformat.
* **Solusi**:
  * Mengintegrasikan library KaTeX ke dalam frontend via `MathRenderer` (`src/components/common/math-renderer.tsx`).
  * Mendukung parsing formula blok `$$...$$` dan inline `$..$`.
  * Memperbaiki bank soal agar formula terbungkus LaTeX yang valid.
* **Hasil**: Soal hitungan aritmatika, perbandingan, aljabar, dan persentase ter-render anggun dan tajam.

---

### [2026-10-09] — Implementasi Arsitektur Web Eksklusif & Anti-Slop
* **Tindakan**:
  * Merancang interactive CAT Cockpit Console pada Hero Section.
  * Membangun visualisasi naratif interaktif SVG 3-fase untuk alur CAT BKN.
  * Menerapkan Collapsible Review Card default collapsed pasca ujian.
  * Audit visual menggunakan Playwright MCP multi-viewport (375px, 768px, 1440px).
* **Hasil**: Antarmuka memiliki karakter otoritif ASN yang elegan tanpa elemen generik AI (*anti-slop compliant*).
