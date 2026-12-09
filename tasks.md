# Implementation Tasks & Roadmap — CPNS SKD Simulation SaaS Platform

* **Status**: Selesai (100% Implemented & Verified)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Engineering Team

Dokumen ini memuat roadmap implementasi terstruktur per irisan vertikal (*vertical slices*). Setiap tugas memiliki ID stabil dan terpetakan langsung ke kode FR pada [prd.md](file:///e:/CPNS/prd.md).

---

## Ringkasan Progres Milestone

* [x] **Milestone 1**: Fondasi Proyek, Basis Data Neon, & Design System
* [x] **Milestone 2**: Sistem Autentikasi Kuki & RBAC Server-Side
* [x] **Milestone 3**: Landing Page Publik Responsif
* [x] **Milestone 4**: Participant Shell (Sidebar-Only) & Dashboard Analitik
* [x] **Milestone 5**: Engine Ujian Simulasi CAT & Mesin Penilaian SKD
* [x] **Milestone 6**: Collapsible Answer Review & Proteksi Zero-Leak
* [x] **Milestone 7**: Pusat Materi Belajar Terstruktur (TWK, TIU, TKP)
* [x] **Milestone 8**: Panel Administrasi Terpisah (`/admin/*`)
* [x] **Milestone 9**: Pengujian Otomatis (Unit, Integrasi, E2E) & Audit Anti-Slop
* [x] **Milestone 10**: Build Produksi, Seed Riil, & Deployment Vercel
* [ ] **Milestone 11**: Manajemen Kurasi Soal Berbasis Paket & Skalabilitas Enterprise


---

## Rincian Tugas Implementasi (Task Breakdown)

### Milestone 1: Fondasi Proyek, Basis Data Neon, & Design System
- [x] **T-001**: Inisialisasi proyek Next.js App Router dengan TypeScript Strict Mode, ESLint, dan Tailwind CSS.
- [x] **T-002**: Konfigurasi design tokens (warna Navy/Teal, tipografi Geist/Inter, border radius) pada `globals.css` dan `tailwind.config.ts` sesuai [design-system.md](file:///e:/CPNS/design-system.md).
- [x] **T-003**: Instalasi komponen dasar shadcn/ui (Button, Input, Card, Dialog, Badge, Tooltip, Sheet, Dropdown).
- [x] **T-004**: Inisialisasi Prisma ORM dan penulisan skema relasional lengkap di `prisma/schema.prisma` sesuai [docs/database.md](file:///e:/CPNS/docs/database.md).
- [x] **T-005**: Konfigurasi Prisma Client singleton dan koneksi Neon PostgreSQL (pooled connection).
- [x] **T-006**: Pembuatan skrip seed database awal (`prisma/seed.ts`) yang memuat akun admin default dan bank soal SKD perdana dengan dukungan field `imageUrl`.

### Milestone 2: Sistem Autentikasi Kuki & RBAC Server-Side
- [x] **T-007**: Implementasi fungsi hashing password (Bcrypt) dan manajemen sesi terenkripsi via HTTP-Only cookie di `src/lib/auth.ts` [FR-AUTH-002].
- [x] **T-008**: Pembuatan halaman registrasi mandiri (`/register`) dengan validasi skema Zod dan role default `PARTICIPANT` [FR-AUTH-001].
- [x] **T-009**: Pembuatan halaman login (`/login` & `/admin/login`) dengan pengalihan rute otomatis sesuai role (`/dashboard` vs `/admin`) [FR-AUTH-002].
- [x] **T-010**: Implementasi alur lupa kata sandi (`/forgot-password` & `/reset-password`) dengan token kedaluwarsa [FR-AUTH-003].
- [x] **T-011**: Pembuatan Next.js Middleware untuk proteksi hak akses (RBAC) pada rute `/dashboard/*` dan `/admin/*` [FR-AUTH-004].

### Milestone 3: Landing Page Publik Responsif
- [x] **T-012**: Pembuatan Navigation Bar publik dan Hero Section dengan headline tajam Bahasa Indonesia dan tombol CTA "Mulai Latihan" [FR-LANDING-001].
- [x] **T-013**: Pembuatan section pengenalan rumpun materi (TWK, TIU, TKP) dan preview visual antarmuka CAT BKN [FR-LANDING-001].
- [x] **T-014**: Pembuatan section alur kerja simulasi (3 langkah pengerjaan) dan FAQ accordion interaktif [FR-LANDING-001].
- [x] **T-015**: Pembuatan footer informatif lengkap dengan disclaimer hukum tanpa klaim palsu kelulusan CPNS [FR-LANDING-002].

### Milestone 4: Participant Shell (Sidebar-Only) & Dashboard Analitik
- [x] **T-016**: Pembuatan layout shell peserta (`/dashboard/layout.tsx`) **Sidebar-Only** murni (tanpa top header) [FR-SHELL-001].
- [x] **T-017**: Implementasi toggle sidebar desktop (expanded 260px vs compact icon-only 80px) dengan tooltip dan persistensi `localStorage` [FR-SHELL-002].
- [x] **T-018**: Implementasi mobile slide-out drawer dengan animasi Motion dan overlay gelap ramah sentuh [FR-SHELL-003].
- [x] **T-019**: Pembuatan kartu ringkasan metrik performa nyata (Ujian Selesai, Skor Tertinggi, Skor Terakhir, Jam Belajar) dengan empty state edukatif [FR-DASH-001, FR-DASH-004].
- [x] **T-020**: Integrasi diagram Recharts untuk memvisualisasikan riwayat nilai TWK/TIU/TKP terhadap garis ambang batas passing grade [FR-DASH-002].

### Milestone 5: Engine Ujian Simulasi CAT & Mesin Penilaian SKD
- [x] **T-021**: Pembuatan halaman katalog paket ujian (`/dashboard/ujian`) dan petunjuk teknis pengerjaan (`/dashboard/ujian/[examId]`) [FR-EXAM-001].
- [x] **T-022**: Implementasi Server Action inisialisasi attempt: mencatat `startedAt` dan `expiresAt` mutlak di basis data [FR-EXAM-002].
- [x] **T-023**: Pembuatan antarmuka ruang ujian CAT (`/dashboard/ujian/[examId]/kerjakan`) bebas distraksi dengan countdown timer dan navigator matriks soal 110 nomor [FR-EXAM-003, FR-EXAM-004].
- [x] **T-024**: Implementasi endpoint autosave progresif jawaban (`/api/exam/[attemptId]/answer`) berbasis upsert idempoten (< 300 ms) beserta penanganan offline [FR-EXAM-005].
- [x] **T-025**: Implementasi tombol toggle "Ragu-ragu / Mark for Review" dengan pembaruan status warna seketika pada navigator [FR-EXAM-004].
- [x] **T-026**: Implementasi mesin penilaian resmi SKD di `src/lib/scoring.ts`: TWK (benar +5), TIU (benar +5), dan TKP (skala bobot opsi 1-5 poin) [FR-SCORE-002, FR-SCORE-003].
- [x] **T-027**: Implementasi finalisasi attempt dan auto-submit saat waktu habis dengan transaksi atomik dan proteksi double-submit [FR-EXAM-006, FR-EXAM-007].

### Milestone 6: Collapsible Answer Review & Proteksi Zero-Leak
- [x] **T-028**: Penegakan proteksi Zero-Leak: memastikan endpoint ujian aktif tidak pernah mengembalikan kunci jawaban atau pembahasan [FR-REVIEW-006].
- [x] **T-029**: Pembuatan halaman hasil ujian (`/dashboard/hasil/[attemptId]`) yang menampilkan skor total, skor per kategori, dan status passing grade [FR-REVIEW-002].
- [x] **T-030**: Pembuatan komponen kartu pembahasan soal berstatus **TERTUTUP (COLLAPSED)** secara default [FR-REVIEW-001].
- [x] **T-031**: Implementasi interaksi buka/tutup selektif per kartu: menampilkan teks soal, opsi terpilih, kunci benar (atau bobot TKP), serta teks pembahasan [FR-REVIEW-003].
- [x] **T-032**: Implementasi tombol aksi masal ("Buka Semua" / "Tutup Semua") dan filter status (Semua, Salah, Benar, Kosong, Kategori) [FR-REVIEW-004, FR-REVIEW-005].

### Milestone 7: Pusat Materi Belajar Terstruktur (TWK, TIU, TKP)
- [x] **T-033**: Pembuatan katalog modul belajar mandiri (`/dashboard/materi`) terbagi atas kategori TWK, TIU, dan TKP [FR-LEARN-001].
- [x] **T-034**: Pembuatan pembaca artikel modul belajar dengan tipografi nyaman dan waktu estimasi baca [FR-LEARN-002].
- [x] **T-035**: Implementasi pencarian modul dan filter topik kompetensi [FR-LEARN-003].
- [x] **T-036**: Implementasi pencatatan progres baca peserta ke tabel `LearningProgress` [FR-LEARN-003].

### Milestone 8: Panel Administrasi Terpisah (`/admin/*`)
- [x] **T-037**: Pembuatan shell panel admin terpisah (`/admin/layout.tsx`) dengan verifikasi server role `ADMIN` [FR-ADMIN-001].
- [x] **T-038**: Pembuatan Admin Dashboard (`/admin`) dengan statistik platform global dan grafik Recharts [FR-ADMIN-002].
- [x] **T-039**: Pembuatan halaman manajemen pengguna (`/admin/pengguna`): daftar user, status suspend, dan riwayat attempt [FR-ADMIN-003].
- [x] **T-040**: Pembuatan CRUD Bank Soal (`/admin/soal`): form tambah/edit butir soal dengan bobot opsi TKP (1-5) dan field `imageUrl` dengan live preview [FR-ADMIN-004].
- [x] **T-041**: Pembuatan manajemen paket ujian (`/admin/paket-ujian`): konfigurasi durasi, passing grade, pemilihan soal, dan publikasi [FR-ADMIN-005].
- [x] **T-042**: Pembuatan editor modul materi belajar (`/admin/materi`) [FR-ADMIN-006].
- [x] **T-043**: Implementasi pencatatan audit log otomatis ke tabel `AdminAuditLog` untuk setiap aksi sensitif admin [FR-ADMIN-007].

### Milestone 9: QA, Testing Otomatis, & Audit Anti-Slop
- [x] **T-044**: Penulisan dan eksekusi Unit Test untuk Scoring Engine SKD (TWK, TIU, TKP weighted) dan validasi Zod.
- [x] **T-045**: Penulisan dan eksekusi Integration Test untuk endpoint Zero-Leak review dan autosave idempoten.
- [x] **T-046**: Penulisan dan eksekusi E2E Test Playwright untuk alur pengerjaan ujian dan verifikasi kartu review tertutup default.
- [x] **T-047**: Pelaksanaan audit aksesibilitas (WCAG AA, navigasi keyboard) dan verifikasi UI Anti-Slop.
- [x] **T-048**: Validasi TypeScript strict dan ESLint tanpa toleransi error.

### Milestone 10: Build Produksi, Seed Riil, & Deployment Vercel
- [x] **T-049**: Uji coba `npm run build` produksi lokal untuk memastikan zero compile errors.
- [x] **T-050**: Pembuatan dataset seed realistis berisi 110 butir soal SKD lengkap (30 TWK, 35 TIU, 45 TKP) dengan kunci dan pembahasan bermutu.
- [x] **T-051**: Konfigurasi deployment Vercel dan sinkronisasi variabel lingkungan produksi (`DATABASE_URL`, `SESSION_SECRET`).
- [x] **T-052**: Finalisasi dokumentasi serah terima dan panduan penggunaan di `README.md`.

### Milestone 11: Manajemen Kurasi Soal Berbasis Paket & Skalabilitas Enterprise
- [x] **T-053**: Pembuatan Halaman Detail Kurasi Paket Ujian (`/admin/paket-ujian/[id]`): rekapitulasi kuota 30 TWK, 35 TIU, 45 TKP, tab navigasi rumpun, dan kartu butir soal berurutan.
- [x] **T-054**: Implementasi Server Action & Drawer Edit Cepat Butir Soal (`updateQuestionAction`): revisi narasi, opsi teks/gambar SVG, kunci benar / bobot 1-5 TKP, pembahasan, dan audit log.
- [x] **T-055**: Implementasi Fitur Duplikasi / Kloning Paket Ujian (`cloneExamPackageAction`): pembuatan paket baru dari paket rujukan dengan 1 klik.
- [x] **T-056**: Implementasi Fitur Bulk Import Spreadsheet/CSV/JSON per Paket Ujian (`importExamPackageAction`): validasi kuota otomatis dan upload instan.
  > Catatan (2026-12-02): validasi kuota saat runtime baru benar-benar diterapkan oleh task gerbang validasi impor (T-077 sampai T-080). Centang T-056 tidak diubah.
- [x] **T-057**: Sinkronisasi dokumentasi sistem di `docs/` dan verifikasi visual Playwright MCP & automated test suites.

### Milestone 12: Penyusunan Bank Soal HOTS Paket 02 & Integrasi Skalabilitas
- [x] **T-058**: Penyusunan Naskah Lengkap 30 Butir Soal TWK HOTS Paket 02 (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia) dengan 5 opsi dan pembahasan komprehensif.
- [x] **T-059**: Penyusunan Naskah Lengkap 35 Butir Soal TIU HOTS Paket 02 (Verbal, Numerik, Penalaran Analitis, dan 10 Soal Figural dengan stimulus & opsi SVG).
- [x] **T-060**: Penyusunan Naskah Lengkap 45 Butir Soal TKP HOTS Paket 02 (Skala 1-5 poin skenario pelayanan publik, jejaring kerja, sosbud, TIK, profesionalisme, dan anti-radikalisme).
- [x] **T-061**: Pembuatan Skrip Seeder / Import Paket Ujian 02 ke PostgreSQL dan validasi kuota 110 butir soal.
- [x] **T-062**: Verifikasi Kurasi Paket Ujian 02 pada Web Admin & Uji Kelayakan Alur Ujian.

### Milestone 13: Integrasi Brand Logo Baru & Hero Motion Experience (heroSkd.tsx)
- [x] **T-063**: Pemasangan Brand Logo & Favicon Web (`public/logo.png`, `public/icon.png`, `src/app/icon.png`, dan integrasi pada Navbar, Footer, serta Sidebar Shell).
- [x] **T-064**: Integrasi Penuh Komponen `HeroSkd` ke dalam `src/components/landing/hero.tsx` (Motion Graphic 4-Scene: Zero-Leak Inspector, 110-Soal & Timer Server, TKP 1-5, dan Passing Grade Result).
- [x] **T-065**: Refaktor & Eliminasi Redundansi Elemen Landing Page (`src/app/page.tsx`) agar terpadu 100% tanpa komponen bentrok.
- [x] **T-066**: Verifikasi Visual Playwright MCP & Validasi Build Bebas Eror.

### Milestone 14: Migrasi Database Cloud Neon & Persiapan Rilis Vercel
- [x] **T-067**: Konfigurasi Kredensial Neon Cloud Database (`DATABASE_URL` pooled & `DIRECT_URL`).
- [x] **T-068**: Eksekusi Sinkronisasi Skema Basis Data ke Neon Cloud (`prisma db push`).
- [x] **T-069**: Eksekusi Seeder Komprehensif ke Neon (Admin, Peserta, Materi Belajar, 110 Soal Paket 01, dan 110 Soal Paket 02).
- [x] **T-070**: Verifikasi Integritas Data Cloud & Panduan Finalisasi Environment Variables di Vercel.

### Milestone 15: Integrasi KaTeX Math Rendering pada Seluruh Antarmuka Ujian & Pembahasan
- [x] **T-071**: Instalasi pustaka KaTeX & integrasi stylesheet global di root layout (`katex/dist/katex.min.css`).
- [x] **T-072**: Pembuatan komponen universal `MathRenderer` (`src/components/common/math-renderer.tsx`) pendukung ekspresi inline math `$ ... $` dan block math `$$ ... $$`.
- [x] **T-073**: Integrasi `MathRenderer` pada Ruang Ujian CAT (`question-viewer.tsx`) untuk naskah soal dan opsi jawaban matematis TIU.
- [x] **T-074**: Integrasi `MathRenderer` pada Kartu Pembahasan Evaluasi (`collapsible-question-card.tsx`) dan Kurator Admin (`package-question-curator.tsx` & `question-list.tsx`).
- [x] **T-075**: Verifikasi kompilasi produksi Next.js, live deployment ke Vercel, dan pengujian rendering formula matematika via Playwright MCP.
- [x] **T-076**: Dukungan parsing Markdown Emphasis (Bold `**teks**` dan Italic `*teks*`) pada `MathRenderer` untuk mengeliminasi karakter bintang mentah pada stimulus naskah soal dan pembahasan.

### Milestone 16: Gerbang Validasi Impor Paket Soal (Komposisi, Kunci, & Bobot TKP)
- [x] **T-077**: Modul validasi murni `src/lib/validations/package-import.ts` (skema zod impor, `imageRefSchema`, `auditPackage`, `orderForStorage`, `hasBlockingErrors`) dan konstanta `src/lib/exam-policy.ts`, beserta unit test `tests/unit/package-import.test.ts`.
- [x] **T-078**: Server action `previewImportPackageAction` (pemeriksaan tanpa tulis, termasuk peringatan duplikat terhadap bank soal) dan penguatan `importExamPackageAction(raw: unknown)` agar memvalidasi ulang di server, mengurutkan TWK→TIU→TKP, dan menyimpan `imageAlt`.
- [x] **T-079**: Gerbang publikasi pada `togglePackageStatusAction` yang menolak status `PUBLISHED` bila audit paket menemukan ERROR.
- [x] **T-080**: Dialog impor dua tahap pada `src/components/admin/package-manager.tsx` (periksa berkas, ringkasan kesalahan dan peringatan, tombol simpan aktif hanya setelah pemeriksaan tanpa kesalahan) beserta sinkronisasi dokumen `docs/api-spec.md`.
- [x] **T-081**: Ekspor isi Paket 02 dari basis data produksi ke `prisma/data/paket-02-questions.ts` (sumber data yang sebelumnya hilang), seed ikut membuat Paket 02 identik dengan produksi, dan uji regresi audit Paket 02.
- [x] **T-082**: Pengaman `prisma/seed.ts`: seed menolak berjalan ke basis data non-lokal kecuali `SEED_ALLOW_REMOTE_DB=ya-hapus-semua-data`; `.vercelignore` mengecualikan cache alat lokal dan screenshot root.
- [x] **T-083**: Revisi konten Paket 01: TKP 45 soal kini berbobot 1–5 berbeda dengan posisi opsi bobot 5 merata (9 per huruf) dan tidak lagi selalu terpanjang (13/45); TWK 30 soal dengan kunci merata (6 per huruf) dan kunci terpanjang 10/30; pembahasan ditulis ulang sesuai huruf baru; 3 soal figural TIU diberi `imageAlt`. Audit Paket 01: 0 error, 0 warning.
- [x] **T-084**: Hapus komentar SVG yang membocorkan kunci ("Jawaban Benar", "KUNCI BENAR", "ANOMALI") dari 83 berkas di `public/assets/soal/`.
- [x] **T-085**: Terbitkan "Paket Latihan 01 (Revisi)" di produksi dari data seed hasil T-083 (110 soal, audit 0 error/0 warning, isi dicek ulang 100% cocok) dan arsipkan Paket Latihan 01 lama; riwayat 2 percobaan lama tetap utuh. Judul/deskripsi seed Paket 01 disamakan (tanpa klaim "resmi BKN").
- [x] **T-086**: Revisi konten Paket 02: TKP tidak lagi selalu urut bobot A1–E5 (opsi bobot 5 kini 9 per huruf, terpanjang 12/45, 7 bobot yang keliru dibetulkan); TWK kunci 6 per huruf dan kunci terpanjang 7/30; `imageAlt` 2 soal figural; kolom dinormalkan (TKP `isCorrect` false, TWK/TIU `scoreWeight` 0). Audit Paket 02: 0 error, 0 warning. Diterbitkan sebagai "Paket Latihan 02 (HOTS, Revisi)"; paket lama diarsipkan.
- [x] **T-087**: Aktifkan ESLint 9 dengan flat config (`eslint.config.mjs`, `next/core-web-vitals` + `next/typescript`) dan script `lint` = `eslint .` (menggantikan `next lint` yang usang). Temuan awal (2 error, 54 warning: `any` di test zero-leak, `@ts-ignore` di next.config, impor/variabel tak terpakai, `<img>`, dependensi hook) dibereskan tanpa mengubah perilaku; `no-img-element` dimatikan hanya untuk pratinjau gambar admin. Lint 0 error/0 warning.
- [x] **T-088**: Perkuat Zero-Leak: select dan mapper soal ujian aktif disatukan di `src/lib/exam/zero-leak.ts` dan dipakai rute API `/api/exam/[attemptId]/questions` serta halaman `ujian/[examId]/kerjakan` (bentuk data tidak berubah); test zero-leak kini menguji modul asli + tripwire teks di kedua call site, dan terbukti gagal saat kebocoran disuntikkan.
- [x] **T-089**: Unslop landing page: palet `kertas` (kertas krem, tinta, warna rumpun TWK/TIU/TKP) di semua bagian, salinan bahasa Indonesia sentence case, dan penghapusan klaim tak terverifikasi ("< 300 ms", "SERVER BKN", "standar resmi BKN").
- [x] **T-090**: Unslop dashboard peserta: sidebar tinta gelap hangat (tetap sidebar-only, KS-002), statistik angka dalam satu panel, grafik tren skor dengan warna rumpun dan garis ambang batas sebagai momen utama, riwayat berstatus teks dengan daftar ringkas di layar sempit, tampilan kosong tanpa sapaan dan klaim BKN.
- [x] **T-091**: Unslop panel admin tahap 1: shell dan sidebar tinta gelap hangat (tanpa amber), navigasi ponsel lewat laci dan sidebar menempel di desktop, halaman Ringkasan (statistik satu panel, komposisi bank soal sebagai batang bertumpuk warna rumpun, sesi dan audit log tanpa pill), dan halaman login admin.
- [ ] **T-092**: Unslop panel admin tahap 2: Bank soal, Paket ujian (termasuk dialog impor dan kurator), Pengguna, Materi, Audit log, dan dialog edit soal.

---

## 🎨 Roadmap Frontend Pro — Arah 2: Ergonomis Modern & Adaptif

Panduan eksekusi UI/UX tingkat lanjut untuk antarmuka yang ramah mata (*100-minute reading comfort*), memiliki hierarki jelas, target sentuh luas (≥ 48px), transisi fluida natural 250ms, dan kepatuhan penuh Anti-Slop & WCAG AA.

### Tahap 1: Fondasi Token Desain & Motion System
- [x] **FP-001**: Konfigurasi token desain Ergonomis Modern pada `globals.css` dan `tailwind.config.ts` (palette warm slate, shadow-xs lembut, border terukur, radius 12-16px).
- [x] **FP-002**: Pembuatan modul motion terstandar di `src/lib/motion.ts` (durasi 250ms, cubic-bezier fluida `[0.16, 1, 0.3, 1]`, penanganan otomatis `prefers-reduced-motion`).

### Tahap 2: Ruang Ujian CAT Ergonomis (`/dashboard/ujian/[examId]/kerjakan`)
- [x] **FP-003**: Revamp Exam Header (timer countdown kontras dengan pulsasi peringatan < 10 menit, status simpan progresif, tombol penyerahan ujian terukur).
- [x] **FP-004**: Revamp Question Viewer & Option Cards (tipografi soal 17px/1.75 line-height, kartu opsi jawaban teks & figural SVG dengan active state empuk dan border tegas, focus-visible ring).
- [x] **FP-005**: Revamp Navigator Matriks 110 Nomor (segmented tabs TWK/TIU/TKP, grid nomor dengan status warna standar BKN, drawer responsif pada mobile).
- [x] **FP-006**: Revamp Modal Dialog Konfirmasi Selesaikan Ujian (kartu rekapitulasi status terjawab/ragu/kosong yang bersih dan informatif).

### Tahap 3: Dashboard Utama Peserta (`/dashboard`)
- [x] **FP-007**: Revamp Kartu Metrik Performa (KPI card operasional nyata tanpa card filler, tipografi angka proporsional).
- [x] **FP-008**: Revamp Grafik Recharts Tren Capaian SKD (styling token, garis ambang batas passing grade TWK/TIU/TKP, custom tooltip interaktif).
- [x] **FP-009**: Revamp Tabel Riwayat Ujian & Empty State (badge kelulusan terstruktur, hover effect baris halus, empty state edukatif).
- [x] **FP-010**: Polishing Sidebar Shell Peserta (transisi lebar 260px ke 80px yang mulus, active link pill dengan spring animation).

### Tahap 4: Halaman Evaluasi & Hasil Ujian (`/dashboard/hasil/[attemptId]`)
- [x] **FP-011**: Revamp Banner Hasil Skor Kumulatif (kartu status kelulusan passing grade yang jelas, breakdown nilai 3 kategori).
- [x] **FP-012**: Revamp Kartu Pembahasan Soal Collapsible (Motion accordion expand reveal, opsi terpilih vs kunci benar vs bobot 1-5 TKP, rujukan materi).
- [x] **FP-013**: Revamp Action Bar Peninjauan (mass toggle "Buka Semua" / "Tutup Semua", filter status Benar/Salah/Kosong, tab kategori terpadu).

### Tahap 5: Landing Page Publik (`/`) & Auth Shell (`/login`, `/register`)
- [x] **FP-014**: Revamp Landing Page Hero Section & Navigasi Publik (headline berwibawa, mockup visual antarmuka CAT BKN, 1 CTA primer).
- [x] **FP-015**: Revamp Section Rumpun Materi SKD & FAQ Accordion (grid materi TWK/TIU/TKP bervariasi, accordion transisi halus).
- [x] **FP-016**: Revamp Auth Cards (Login, Register, Forgot Password dengan visual harmonis dan umpan balik kesalahan yang jelas).

### Tahap 6: Verifikasi Kualitas Frontend Pro (Playwright MCP & Audit Anti-Slop)
- [x] **FP-017**: Pengujian visual responsif multi-viewport (375px mobile, 768px tablet, 1440px desktop) dengan tangkapan layar Playwright MCP.
- [x] **FP-018**: Verifikasi Aksesibilitas WCAG 2.1 AA (kontras rasio ≥ 4.5:1, keyboard navigasi, tap-target ≥ 44px).
- [x] **FP-019**: Verifikasi performa, konsol bersih (0 error), typecheck, dan production build passing.

---

## 💎 Roadmap Web Eksklusif — Presisi Otoritatif CAT CPNS

Konsep: *"Ruang Uji Virtual Otoritatif yang Menghadirkan Presisi CAT BKN dengan Ketenteraman Fokus dan Umpan Balik Analitis yang Mendalam."*

### Tahap 1: Hero Rancangan Khusus (Interactive CAT Cockpit)
- [x] **WE-001**: Implementasi komponen interactive CAT Cockpit Console pada Hero Section (preview live timer, selector simulasi soal TWK/TIU/TKP, live autosave indicator, feedback bobot 1–5).

### Tahap 2: Motion Graphic Naratif Interaktif SVG (Alur CAT Otoritatif)
- [x] **WE-002**: Pembuatan visualisasi naratif interaktif SVG 3-fase di landing page (Otoritatif Server Timer & Zero-Leak Shield, Autosave Idempoten < 300ms, Multi-Tier TKP Scoring & Collapsible Review).

### Tahap 3: Signature Details & Halaman 404 Kustom
- [x] **WE-003**: Implementasi count-up animation angka tabular fluida pada banner hasil evaluasi ujian.
- [x] **WE-004**: Pembuatan halaman 404 kustom berkarakter ASN yang anggun dengan navigasi pemulihan cepat.

### Tahap 4: Gerbang Kualitas & Verifikasi Playwright MCP
- [x] **WE-005**: Verifikasi visual Playwright multi-viewport (375px, 768px, 1440px), pengujian reduced-motion, typecheck strict, dan test suites.

---

## ⚡ Optimasi Kecepatan Navigasi & Latensi Cloud (Edge & Network Performance)
- [x] **PERF-001**: Relokasi region komputasi serverless Vercel ke `sin1` (Singapura) via `vercel.json` untuk menyatukan data center dengan Neon DB AWS `ap-southeast-1` (memangkas latensi RTT jaringan dari ~250ms ke ~2ms).
- [x] **PERF-002**: Deduplikasi query autentikasi sesi `getCurrentUser` menggunakan `React.cache()` guna mengeliminasi kueri basis data ganda per request tree.
- [x] **PERF-003**: Optimalisasi koneksi Prisma pooler singleton pada runtime warm container serverless (`prisma.ts`).
- [x] **PERF-004**: Penyediaan streaming loading UI skeleton (`loading.tsx`) untuk rute peserta dan admin guna mengeliminasi blocking navigation pada App Router.
- [x] **PERF-005**: Pengaktifan `prefetch={true}` pada seluruh tautan navigasi di `ParticipantSidebar` dan `AdminSidebar` untuk instant zero-latency page transitions.



