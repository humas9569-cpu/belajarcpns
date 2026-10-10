# Peta Fitur ke Kode — Analisis CodeGraph

* **Basis Pemetaan**: Analisis Graf Dependensi AST & CodeGraph (137 Berkas Sumber)
* **Status**: Aktif & Terverifikasi
* **Diperbarui**: 2026-10-10

Dokumen ini memetakan seluruh arsitektur kode sumber di `e:/CPNS` ke fitur bisnis yang dapat diaudit dan ditelusuri secara akurat.

---

## 1. Modul Pusat Graf (CodeGraph Hotspots & Central Modules)

Berdasarkan analisis bobot relasi (fan-in & fan-out) CodeGraph:

| Modul / Berkas | Fan-In | Fan-Out | Skor Graf | Peran Arsitektur |
| :--- | :---: | :---: | :---: | :--- |
| [`src/components/ui/button.tsx`](file:///e:/CPNS/src/components/ui/button.tsx) | 34 | 4 | **72.0** | Komponen tombol atomik primer di seluruh antarmuka |
| [`src/lib/auth.ts`](file:///e:/CPNS/src/lib/auth.ts) | 29 | 5 | **63.0** | Otorisasi sesi, enkripsi kata sandi, & helper `React.cache()` |
| [`src/components/ui/badge.tsx`](file:///e:/CPNS/src/components/ui/badge.tsx) | 23 | 3 | **49.0** | Indikator visual status soal, timer, dan ambang batas kelulusan |
| [`src/lib/prisma.ts`](file:///e:/CPNS/src/lib/prisma.ts) | 23 | 1 | **47.0** | Klien Prisma singleton dengan PgBouncer pooler Neon DB |
| [`src/components/ui/card.tsx`](file:///e:/CPNS/src/components/ui/card.tsx) | 17 | 2 | **36.0** | Kontainer visual kartu soal, ringkasan nilai, dan metrik |
| [`src/components/ui/input.tsx`](file:///e:/CPNS/src/components/ui/input.tsx) | 14 | 2 | **30.0** | Form kontrol atomik untuk autentikasi dan pencarian |
| [`src/lib/utils.ts`](file:///e:/CPNS/src/lib/utils.ts) | 12 | 2 | **26.0** | Helper `cn()` untuk penggabungan kelas Tailwind |
| [`src/lib/actions/auth.ts`](file:///e:/CPNS/src/lib/actions/auth.ts) | 8 | 6 | **22.0** | Server Actions registrasi, login, logout, dan reset password |
| [`src/lib/actions/exam.ts`](file:///e:/CPNS/src/lib/actions/exam.ts) | 6 | 5 | **17.0** | Server Actions inisiasi, autosave jawaban, dan submit ujian |
| [`src/lib/actions/admin.ts`](file:///e:/CPNS/src/lib/actions/admin.ts) | 6 | 4 | **16.0** | Server Actions kurasi bank soal, rilis paket ujian, dan audit |
| [`src/types/index.ts`](file:///e:/CPNS/src/types/index.ts) | 6 | 0 | **12.0** | Definisi kontrak tipe TypeScript terpusat |
| [`src/components/layout/participant-sidebar.tsx`](file:///e:/CPNS/src/components/layout/participant-sidebar.tsx) | 1 | 10 | **12.0** | Shell navigasi vertikal peserta (Sidebar-Only) |
| [`src/components/review/collapsible-question-card.tsx`](file:///e:/CPNS/src/components/review/collapsible-question-card.tsx) | 2 | 7 | **11.0** | Kartu pembahasan soal interaktif (default collapsed) |

---

## 2. Peta Rute Aplikasi (Next.js App Router)

### A. Rute Publik (Landing Page)
* **URL**: `/`
* **File Rute**: [`src/app/page.tsx`](file:///e:/CPNS/src/app/page.tsx), [`src/app/layout.tsx`](file:///e:/CPNS/src/app/layout.tsx)
* **Komponen Terkait**:
  * [`src/components/landing/navbar.tsx`](file:///e:/CPNS/src/components/landing/navbar.tsx) — Top bar landing page publik
  * [`src/components/landing/hero.tsx`](file:///e:/CPNS/src/components/landing/hero.tsx) — Hero dengan interactive CAT Cockpit Console
  * [`src/components/landing/competencies.tsx`](file:///e:/CPNS/src/components/landing/competencies.tsx) — Rincian TWK, TIU, TKP
  * [`src/components/landing/cat-workflow-interactive.tsx`](file:///e:/CPNS/src/components/landing/cat-workflow-interactive.tsx) — Visualisasi alur CAT 3-fase SVG
  * [`src/components/landing/faq.tsx`](file:///e:/CPNS/src/components/landing/faq.tsx) — Pertanyaan lazim interaktif accordion
  * [`src/components/landing/footer.tsx`](file:///e:/CPNS/src/components/landing/footer.tsx) — Disclaimer hukum & informasi platform

### B. Rute Autentikasi
* **URL**: `/login`, `/register`, `/forgot-password`, `/reset-password`
* **File Rute**:
  * [`src/app/(auth)/login/page.tsx`](file:///e:/CPNS/src/app/(auth)/login/page.tsx)
  * [`src/app/(auth)/register/page.tsx`](file:///e:/CPNS/src/app/(auth)/register/page.tsx)
  * [`src/app/(auth)/forgot-password/page.tsx`](file:///e:/CPNS/src/app/(auth)/forgot-password/page.tsx)
  * [`src/app/(auth)/reset-password/page.tsx`](file:///e:/CPNS/src/app/(auth)/reset-password/page.tsx)
* **Middleware Guard**: [`src/middleware.ts`](file:///e:/CPNS/src/middleware.ts)

### C. Rute Peserta (Participant Shell — Sidebar-Only)
* **Layout**: [`src/app/(participant)/dashboard/layout.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/layout.tsx)
* **Loading State**: [`src/app/(participant)/dashboard/loading.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/loading.tsx)
* **Halaman Sub-Menu**:
  * `/dashboard` — [`src/app/(participant)/dashboard/page.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/page.tsx) (Statistik & Tren Recharts)
  * `/dashboard/ujian` — [`src/app/(participant)/dashboard/ujian/page.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/ujian/page.tsx) (Katalog Paket Ujian)
  * `/dashboard/ujian/[examId]` — Detail instruksi paket ujian
  * `/dashboard/ujian/[examId]/kerjakan` — CAT Exam Cockpit pengerjaan 110 soal
  * `/dashboard/riwayat` — [`src/app/(participant)/dashboard/riwayat/page.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/riwayat/page.tsx) (Riwayat pengerjaan)
  * `/dashboard/hasil/[attemptId]` — Evaluasi ujian & pembahasan kartu collapsible
  * `/dashboard/materi` — Pusat modul materi TWK, TIU, TKP
  * `/dashboard/profil` — Pengaturan identitas & kata sandi akun

### D. Rute Konsol Admin
* **Layout**: [`src/app/admin/layout.tsx`](file:///e:/CPNS/src/app/admin/layout.tsx)
* **Loading State**: [`src/app/admin/loading.tsx`](file:///e:/CPNS/src/app/admin/loading.tsx)
* **Halaman**:
  * `/admin` — [`src/app/admin/page.tsx`](file:///e:/CPNS/src/app/admin/page.tsx) (Overview KPI, diagram, ringkasan aktivitas)
  * `/admin/soal` — Manajemen bank soal lengkap dengan filter & LaTeX KaTeX
  * `/admin/paket-ujian` — Manajemen paket ujian & penugasan butir soal
  * `/admin/pengguna` — Pengelolaan akun peserta (status aktif/suspend)
  * `/admin/materi` — Kurasi modul belajar
  * `/admin/audit` — Log jejak aktivitas sistem

---

## 3. Peta Endpoint API & Engine CAT

| Endpoint | Metode | Handler | Fungsi |
| :--- | :---: | :--- | :--- |
| `/api/exam/start` | POST | `src/app/api/exam/start/route.ts` | Memulai sesi ujian baru, menginisiasi timer server |
| `/api/exam/[attemptId]/questions` | GET | `src/app/api/exam/[attemptId]/questions/route.ts` | **Zero-Leak Protected**: Menyajikan 110 soal tanpa kunci jawaban |
| `/api/exam/[attemptId]/answer` | POST | `src/app/api/exam/[attemptId]/answer/route.ts` | Autosave jawaban idempoten realtime (<300ms) |
| `/api/exam/[attemptId]/submit` | POST | `src/app/api/exam/[attemptId]/submit/route.ts` | Menutup sesi ujian, menghitung skor TWK/TIU/TKP otomatis |
| `/api/exam/[attemptId]/review` | GET | `src/app/api/exam/[attemptId]/review/route.ts` | Menyajikan kunci jawaban dan pembahasan pasca ujian selesai |

---

## 4. Layer Basis Data (Prisma ORM & PostgreSQL)

Entitas data utama di [`prisma/schema.prisma`](file:///e:/CPNS/prisma/schema.prisma):
1. **`User`**: Akun pengguna dengan peran `PARTICIPANT` atau `ADMIN`.
2. **`Session`**: Sesi berbasis token UUID dengan masa aktif 7 hari di tabel terpisah.
3. **`ExamPackage`**: Paket simulasi CAT berdurasi 100 menit dengan passing grade resmi (TWK: 65, TIU: 80, TKP: 166).
4. **`Question`**: Butir soal yang mendukung field `imageUrl` (aset lokal atau URL aman).
5. **`QuestionOption`**: 5 opsi pilihan (A, B, C, D, E).
   * Pada TWK/TIU: `isCorrect: Boolean`.
   * Pada TKP: `scoreWeight: Int (1-5)`.
6. **`ExamAttempt`**: Sesi pengerjaan berbatas waktu `startedAt` & `expiresAt`.
7. **`AttemptAnswer`**: Rekam jejak jawaban peserta beserta status ragu-ragu (`isDoubtful`).
8. **`ExamScore`**: Hasil kalkulasi nilai resmi kumulatif dan status kelulusan (`isPassed`).
9. **`LearningMaterial`** & **`UserProgress`**: Modul pembelajaran mandiri dan pemantau progres.

---

## 5. Suite Pengujian Otomatis (Test Suite)

* [`tests/unit/scoring.test.ts`](file:///e:/CPNS/tests/unit/scoring.test.ts): Uji akurasi kalkulasi skor SKD, passing grade BKN, dan bobot 1–5 TKP.
* [`tests/unit/validation.test.ts`](file:///e:/CPNS/tests/unit/validation.test.ts): Uji skema validasi Zod untuk registrasi, login, dan modul input.
* [`tests/integration/zero-leak.test.ts`](file:///e:/CPNS/tests/integration/zero-leak.test.ts): Uji proteksi kebocoran kunci jawaban selama sesi ujian berjalan.
* [`tests/e2e/exam-flow.test.ts`](file:///e:/CPNS/tests/e2e/exam-flow.test.ts): Uji alur pengerjaan ujian menyeluruh dari start hingga review.
