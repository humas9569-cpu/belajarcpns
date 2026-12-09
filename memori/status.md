# Status Pekerjaan & Eksekusi Platform CPNS SKD

* **Status Lingkungan**: Produksi Live
* **URL Produksi**: [`https://cpns-skd.vercel.app`](https://cpns-skd.vercel.app)
* **Basis Data**: Neon PostgreSQL AWS Singapore (`ap-southeast-1`) via PgBouncer Pooler
* **Region Komputasi Serverless**: Singapore (`sin1`)
* **Diperbarui**: 2026-10-10

---

## 🚀 Ringkasan Capaian Milestone

| Milestone | Ruang Lingkup | Status |
| :--- | :--- | :---: |
| **Milestone 1** | Fondasi Proyek, Basis Data Neon, & Design System | Selesai |
| **Milestone 2** | Sistem Autentikasi Kuki & RBAC Server-Side | Selesai |
| **Milestone 3** | Landing Page Publik Responsif | Selesai |
| **Milestone 4** | Participant Shell (Sidebar-Only) & Dashboard Analitik | Selesai |
| **Milestone 5** | Engine Ujian Simulasi CAT & Mesin Penilaian SKD | Selesai |
| **Milestone 6** | Collapsible Answer Review & Proteksi Zero-Leak | Selesai |
| **Milestone 7** | Pusat Materi Belajar Terstruktur (TWK, TIU, TKP) | Selesai |
| **Milestone 8** | Panel Administrasi Terpisah (`/admin/*`) | Selesai |
| **Milestone 9** | Pengujian Otomatis (Unit, Integrasi, E2E) & Audit Anti-Slop | Selesai |
| **Milestone 10** | Build Produksi, Seed Riil, & Deployment Vercel | Selesai |
| **Milestone 11** | Standar Frontend Pro Max & Eksklusif CAT Cockpit | Selesai |
| **Milestone 12** | Optimasi Kecepatan Navigasi & Edge Network Latency (sin1) | Selesai |

---

## 🛠️ Gerbang Validasi Impor Paket (2026-12-02)

* Gerbang validasi impor paket soal (Milestone 16) ter-commit di `b6bd7b6`: modul audit murni, `previewImportPackageAction`, gerbang publikasi, dan dialog impor dua tahap.
* Komposisi paket 30/35/45 dipusatkan di `DEFAULT_PACKAGE_COMPOSITION` (`src/lib/exam-policy.ts`) dan kurator admin memakainya.
* Terverifikasi: `tsc --noEmit`, unit test (`package-import`, `validation`, `scoring`), `next build`, uji dialog impor oleh pengguna, dan uji end-to-end di DB lokal: impor 110 soal berurutan acak dengan nomor ganda tersimpan sebagai DRAFT dan terurut TWK→TIU→TKP; publish ditolak saat soal 66 diberi dua bobot 5, lalu berhasil setelah diperbaiki. T-077 s/d T-080 selesai.
* Belum terverifikasi: lint (ESLint belum dikonfigurasi); perubahan ini belum di-deploy.
* Catatan lingkungan lokal (Windows): jangan menjalankan `next start` bersamaan dengan `next dev`/`next build` di folder yang sama. `next start` memuat `query_engine-windows.dll.node` (disalin PrismaPlugin ke `.next/server/chunks`), DLL terkunci, dan `next dev`/`next build` macet di "Starting...". `next start` juga membaca `.env.production` (DB produksi).

---

## 🗄️ Sumber Data Paket 02 & Pengaman Seed (2026-12-09)

* Paket 02 kini punya berkas sumber `prisma/data/paket-02-questions.ts` (ekspor baca-saja dari produksi). Seed lokal menghasilkan Paket 02 identik dengan produksi (dibandingkan per soal dan opsi).
* Catatan data: di Paket 02, opsi TKP bernilai 5 tersimpan dengan `isCorrect: true` dan opsi TWK/TIU punya `scoreWeight` bukan nol; berbeda dari konvensi Paket 01, tetapi tidak memengaruhi skor (TWK/TIU dinilai dari `isCorrect`, TKP dari `scoreWeight`).
* `prisma/seed.ts` menolak `DATABASE_URL` non-lokal kecuali `SEED_ALLOW_REMOTE_DB=ya-hapus-semua-data`.
* PostgreSQL lokal (scoop) hanya untuk pengembangan; jangan menyalurkan output `pg_ctl start` ke pipa (proses server mewarisi pipa dan perintah menggantung).

---

## ✍️ Revisi Konten Paket 01 (2026-12-09)

* Data seed Paket 01 direvisi (T-083): audit Paket 01 kini 0 error dan 0 warning.
* Paket 02 (T-086): direvisi dan diterbitkan sebagai "Paket Latihan 02 (HOTS, Revisi)"; paket lama diarsipkan dengan 8 riwayat percobaan utuh. Paket aktif di produksi: Paket 01 (Revisi) dan Paket 02 (HOTS, Revisi); keduanya audit 0 error/0 warning.
* Produksi (T-085): revisi diterbitkan sebagai paket baru "Paket Latihan 01 (Revisi)"; paket lama berstatus ARCHIVED agar riwayat percobaan (jawaban tersimpan sebagai ID baris opsi) tetap menunjuk soal yang benar-benar dikerjakan. Kesepakatan: revisi konten paket yang sudah punya riwayat diterbitkan sebagai paket baru, bukan diubah di tempat.
* Komentar SVG yang membocorkan kunci dihapus (T-084). Skrip lama `scripts/generate-figural-svgs.ts` (menulis gambar versi lama dengan bingkai penanda kunci dan komentar KUNCI BENAR) dihapus; berkas SVG di `public/assets/soal/` kini satu-satunya sumber gambar soal.

---

## 🧹 ESLint & GitHub (2026-12-09)

* Repo tersambung ke GitHub privat `humas9569-cpu/belajarcpns` (branch `main`, format objek SHA-1; repo GitHub sempat dibuat SHA-256 dan harus dibuat ulang).
* ESLint aktif (T-087): `npm run lint` = `eslint .`, 0 error/0 warning. Tiga `eslint-disable` untuk `react-hooks/exhaustive-deps` di `exam-room.tsx` disengaja (handler tidak stabil; menambahkannya akan mereset timer/listener).
* CI (`.github/workflows/ci.yml`) menjalankan `npm test`, yang memuat test integrasi/e2e; perlu basis data sehingga langkah test di CI kemungkinan masih gagal.

---

## 🔒 Zero-Leak Diperkuat (2026-12-09)

* Proyeksi soal ujian aktif kini satu sumber: `src/lib/exam/zero-leak.ts` (`EXAM_QUESTION_SELECT`, `toExamQuestionPayload`). Rute API soal dan halaman kerjakan wajib memakainya; jangan menulis `select` soal sendiri di jalur peserta.
* `tests/integration/zero-leak.test.ts` mengimpor modul asli (sebelumnya hanya menguji salinan logika) dan memeriksa teks kedua call site; tidak butuh DB, jadi CI tidak perlu PostgreSQL untuk test saat ini.

---

## 📊 Indikator Kesehatan Sistem (System Health)

* **TypeScript Compilation**: `Strict Mode` 100% Lulus (0 Tipe `any`, 0 Error)
* **Next.js Production Build**: Lulus (`Compiled successfully in 12.9s`)
* **Test Suites**: Seluruh unit & integration tests passing
* **Latensi Jaringan Navigasi**: ~2–5ms (Data Center Singapura Terpadu)
* **Feedback Navigasi Klien**: Respons instan (<50ms) dengan streaming skeleton pulse

---

## 📌 Titik Berhenti & Rencana Berikutnya

1. **Titik Berhenti Saat Ini**:
   * Sistem memori proyek telah selesai diinisialisasi secara komprehensif menggunakan analisis CodeGraph AST.
   * Region komputasi telah direlokasi ke `sin1` dan kueri sesi telah ter-cache.
2. **Potensi Pekerjaan Berikutnya**:
   * Penambahan paket soal SKD Paket 03 & 04 melalui konsol admin jika diperlukan.
   * Monitoring metrik Core Web Vitals (INP, LCP, CLS) pada dashboard analitik pengguna aktif.
