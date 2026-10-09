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

