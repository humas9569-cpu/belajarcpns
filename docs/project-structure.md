# Project Structure & Architecture Conventions — CPNS SKD Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Engineering Team

Dokumen ini mendefinisikan struktur direktori proyek Next.js App Router, pemisahan modul, dan konvensi penamaan kode.

---

## 1. Peta Struktur Direktori

```
e:/CPNS/
├── .env.example                     # Panduan konfigurasi variabel lingkungan
├── architecture.md                  # Dokumen arsitektur sistem menyeluruh
├── design-system.md                 # Standar token desain, warna, & aturan anti-slop
├── prd.md                           # Dokumen kebutuhan produk (PRD)
├── tasks.md                         # Roadmap & daftar tugas implementasi ber-ID
├── README.md                        # Panduan instalasi dan dokumentasi proyek
├── AGENTS.md                        # Aturan agen AI & konvensi memori
│
├── docs/                            # Direktori dokumentasi spesifikasi teknis
│   ├── adr/                         # Architecture Decision Records (ADR-001 s/d ADR-005)
│   ├── discovery.md                 # Temuan awal dan analisis profil pengguna
│   ├── user-stories.md              # Skenario kebutuhan pengguna Given/When/Then
│   ├── nfr.md                       # Kebutuhan non-fungsional, CWV, & threat model
│   ├── information-architecture.md  # Sitemap, alur interaksi, & shell spec
│   ├── tech-stack.md                # Matriks teknologi terpilih & dependensi
│   ├── database.md                  # Skema Prisma & relasi basis data
│   ├── api-spec.md                  # Kontrak endpoint API & validasi Zod
│   ├── security.md                  # Threat model & protokol pertahanan zero-leak
│   ├── testing-strategy.md          # Piramida pengujian unit, integrasi, & E2E
│   ├── environment.md               # Konfigurasi runtime & setup Neon DB
│   ├── project-structure.md         # Dokumen ini (konvensi direktori)
│   └── ci-cd.md                     # Pipeline otomasi pengujian & deploy Vercel
│
├── prisma/                          # Layer Basis Data & ORM
│   ├── schema.prisma                # Definisi model data relasional
│   ├── migrations/                  # Riwayat migrasi PostgreSQL
│   ├── seed.ts                      # Skrip pengisian data awal (Admin & Soal SKD)
│   └── data/                        # Dataset seed butir soal TWK, TIU, TKP
│
├── public/                          # Aset Statis Publik
│   ├── assets/soal/                 # Gambar lokal untuk soal figural TIU & diagram TKP
│   └── favicon.ico
│
├── src/                             # Kode Sumber Aplikasi Utama
│   ├── app/                         # Next.js App Router
│   │   ├── (public)/                # Rute publik (Landing page)
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (auth)/                  # Rute autentikasi
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── forgot-password/page.tsx
│   │   │   └── reset-password/page.tsx
│   │   ├── (participant)/dashboard/ # Participant Shell (SIDEBAR-ONLY LAYOUT)
│   │   │   ├── layout.tsx           # Shell bebas top header dengan Sidebar vertikal
│   │   │   ├── page.tsx             # Dashboard ringkasan skor & grafik
│   │   │   ├── ujian/
│   │   │   │   ├── page.tsx         # Katalog paket ujian SKD
│   │   │   │   ├── [examId]/page.tsx # Petunjuk teknis pengerjaan
│   │   │   │   └── [examId]/kerjakan/page.tsx # Ruang ujian CAT interaktif
│   │   │   ├── hasil/[attemptId]/page.tsx # Hasil & Collapsible Answer Review
│   │   │   ├── riwayat/page.tsx     # Riwayat ujian lengkap
│   │   │   ├── materi/
│   │   │   │   ├── page.tsx         # Katalog materi
│   │   │   │   └── [category]/[slug]/page.tsx # Baca modul modul TWK/TIU/TKP
│   │   │   └── profil/page.tsx      # Pengaturan profil peserta
│   │   ├── admin/                   # Admin Shell (PANEL TERPISAH)
│   │   │   ├── layout.tsx           # Layout navigasi khusus administrator
│   │   │   ├── page.tsx             # Dashboard statistik platform
│   │   │   ├── login/page.tsx       # Login terisolasi admin
│   │   │   ├── pengguna/page.tsx    # Manajemen user & suspend
│   │   │   ├── soal/                # CRUD Bank Soal & input URL gambar
│   │   │   ├── paket-ujian/page.tsx # Penyusun paket & passing grade
│   │   │   ├── materi/page.tsx      # Manajemen modul belajar
│   │   │   └── pengaturan/page.tsx  # Audit log & sistem
│   │   └── api/                     # Route Handlers API (Protected Endpoints)
│   │       ├── auth/
│   │       ├── exam/
│   │       └── admin/
│   │
│   ├── components/                  # Komponen Antarmuka Reusable
│   │   ├── ui/                      # Komponen atomik shadcn/ui (Button, Dialog, Card)
│   │   ├── layout/                  # Sidebar navigasi peserta & drawer mobile
│   │   ├── exam/                    # Timer countdown, lembar soal, navigator grid
│   │   ├── review/                  # Kartu pembahasan tertutup (Collapsible Review)
│   │   ├── dashboard/               # Widget metrik & diagram Recharts
│   │   └── landing/                 # Section landing page (Hero, Features, FAQ)
│   │
│   ├── lib/                         # Logika Inti, Layanan Bisnis, & Helper
│   │   ├── prisma.ts                # Prisma Client singleton
│   │   ├── auth.ts                  # Sesi cookie & verifikasi role server
│   │   ├── scoring.ts               # Mesin kalkulasi nilai resmi TWK, TIU, TKP
│   │   ├── validations/             # Skema validasi Zod (auth, soal, exam)
│   │   └── utils.ts                 # Helper classNames, format tanggal/angka id-ID
│   │
│   └── types/                       # Definisi Tipe TypeScript Global
│
└── tests/                           # Pengujian Otomatis
    ├── unit/                        # Tes scoring engine & validasi Zod
    ├── integration/                 # Tes endpoint zero-leak & autosave
    └── e2e/                         # Tes skenario browser Playwright
```

---

## 2. Konvensi Penamaan Kode

1. **Berkas & Direktori**: Menggunakan format `kebab-case` (contoh: `sidebar-shell.tsx`, `exam-navigator.tsx`, `collapsible-card.tsx`).
2. **Komponen React**: Menggunakan format `PascalCase` (contoh: `ExamNavigator`, `CollapsibleReviewCard`).
3. **Fungsi & Variabel**: Menggunakan format `camelCase` (contoh: `calculateSkdScore`, `saveProgressiveAnswer`).
4. **Konstanta & Enum**: Menggunakan format `UPPER_SNAKE_CASE` (contoh: `PASSING_GRADE_TWK`, `QuestionCategory.TKP`).
