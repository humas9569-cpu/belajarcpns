# Platform Simulasi CAT CPNS SKD (SaaS Platform)

Platform berbasis web (*Software as a Service*) untuk simulasi ujian Seleksi Kompetensi Dasar (SKD) Calon Pegawai Negeri Sipil (CPNS) berbasis Computer Assisted Test (CAT). Dibangun dengan arsitektur modern yang siap produksi (*production-minded MVP*), mengintegrasikan basis data relasional PostgreSQL (Neon Serverless), Prisma ORM, Next.js App Router, dan sistem keamanan berlapis.

---

## 🌟 Fitur Utama

1. **Simulasi CAT BKN Realistis**:
   * Komposisi resmi: **110 Butir Soal** (30 TWK, 35 TIU, 45 TKP) dengan batas waktu mutlak **100 Menit**.
   * Countdown timer otoritatif server (anti-manipulasi jam lokal).
   * Autosave progresif jawaban (< 300 ms) dengan ketahanan jaringan offline.
   * Navigator matriks soal 110 nomor dengan status terjawab, belum terjawab, dan ragu-ragu (*mark for review*).
2. **Mesin Penilaian Resmi & Berbobot**:
   * **TWK & TIU**: Jawaban benar (+5), salah/kosong (0).
   * **TKP**: Penilaian skala bertingkat (1 sampai 5 poin per opsi jawaban).
   * Evaluasi kelulusan otomatis terhadap *passing grade* (TWK 65, TIU 80, TKP 166).
3. **Fitur Khusus: Collapsible Answer Review**:
   * Halaman hasil ujian menampilkan kartu pembahasan dalam keadaan **TERTUTUP (COLLAPSED)** secara default.
   * Peserta dapat mengkaji soal secara mandiri tanpa terkena spoiler kunci jawaban.
   * Buka-tutup selektif per butir soal, tombol aksi masal, dan filter status (Salah, Benar, Kosong, Kategori).
   * Kunci jawaban, bobot opsi TKP, dan pembahasan **dijamin tidak pernah dikirim ke browser** sebelum ujian difinalisasi secara resmi (*Zero-Leak Boundary*).
4. **Participant Shell — Sidebar-Only Layout**:
   * Area peserta (`/dashboard/*`) bersih dari top header/navbar konvensional.
   * Navigasi vertikal terpadu (Desktop expanded 260px, compact icon-only 80px dengan tooltip, dan mobile slide-out drawer).
5. **Pusat Materi Belajar Mandiri**:
   * Modul terstruktur untuk rumpun TWK, TIU, dan TKP lengkap dengan rumus cepat, tips pengerjaan, dan pelacakan progres membaca.
6. **Panel Administrasi Terpisah (`/admin/*`)**:
   * Antarmuka terisolasi penuh dengan proteksi Role-Based Access Control (RBAC).
   * CRUD Bank Soal dengan bobot opsi TKP dan dukungan tautan gambar (*figural TIU & diagram TKP*).
   * Manajemen paket ujian, manajemen pengguna (aktivasi/suspend), dan audit log aktivitas sensitif.

---

## 🛠️ Tumpukan Teknologi (Tech Stack)

* **Kerangka & Bahasa**: [Next.js](https://nextjs.org/) (App Router, Server Actions) & [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
* **Basis Data & ORM**: [Neon Serverless PostgreSQL](https://neon.tech/) & [Prisma ORM](https://www.prisma.io/)
* **Gaya & Komponen UI**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), & pola layout [Preline UI](https://preline.co/)
* **Animasi & Visualisasi**: [Motion for React](https://motion.dev/) & [Recharts](https://recharts.org/)
* **Validasi & Formulir**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
* **Hosting & Deployment**: [Vercel](https://vercel.com/)

---

## 🚀 Panduan Memulai Cepat (Local Development)

### 1. Prasyarat Sistem
* Node.js v18.18+ atau v20+
* Akun gratis di [Neon.tech](https://neon.tech) untuk basis data PostgreSQL

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Variabel Lingkungan
Salin berkas `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```
Sesuaikan `DATABASE_URL` dengan connection string Neon (pooled) dan `DIRECT_URL` (direct connection).

### 4. Sinkronisasi Basis Data & Seed Data
Jalankan migrasi skema dan inisialisasi dataset awal:
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Akun Bawaan (Default Seed Credentials)
Setelah menjalankan `npx prisma db seed`, Anda dapat langsung masuk menggunakan akun default berikut:
* **Administrator**:
  * Email: `admin@simulasicpns.id`
  * Sandi: `AdminSecurePassword2026!`
  * Portal: `http://localhost:3000/admin/login`
* **Peserta Latihan**:
  * Email: `peserta@simulasicpns.id`
  * Sandi: `PesertaPassword123!`
  * Portal: `http://localhost:3000/login`

### 6. Menjalankan Server Pengembangan
```bash
npm run dev
```
Buka peramban di `http://localhost:3000`.

---

## ☁️ Panduan Deployment Produksi (Vercel)

1. **Unggah Proyek ke Repositori Git** (GitHub / GitLab).
2. **Impor Proyek ke Dashboard Vercel**:
   * Framework Preset: `Next.js`
   * Root Directory: `./`
3. **Konfigurasikan Environment Variables di Vercel**:
   * `DATABASE_URL`: Connection string PostgreSQL Neon pooled (PgBouncer mode, port 6543)
   * `DIRECT_URL`: Connection string PostgreSQL Neon direct (port 5432)
   * `SESSION_SECRET`: String acak kuat (min. 32 karakter) untuk sesi kuki
   * `NEXT_PUBLIC_APP_URL`: URL domain produksi Anda (misal: `https://simulasicpns.vercel.app`)
4. **Deploy**:
   * Vercel akan otomatis mengeksekusi build command `prisma generate && next build`.
   * Setelah deploy sukses, jalankan skrip seed pada database produksi bila diperlukan: `npx prisma db seed`.


---

## 📚 Indeks Dokumentasi Proyek

* [PRD (Product Requirements Document)](file:///e:/CPNS/prd.md)
* [Arsitektur Sistem & Immutability](file:///e:/CPNS/architecture.md)
* [Design System & UI Anti-Slop Rules](file:///e:/CPNS/design-system.md)
* [Spesifikasi Basis Data & Skema Prisma](file:///e:/CPNS/docs/database.md)
* [Spesifikasi API & Kontrak Zero-Leak](file:///e:/CPNS/docs/api-spec.md)
* [Roadmap & Daftar Tugas (tasks.md)](file:///e:/CPNS/tasks.md)
* [Architecture Decision Records (ADR)](file:///e:/CPNS/docs/adr/README.md)
* [Model Ancaman Keamanan](file:///e:/CPNS/docs/security.md)
* [Strategi Pengujian & QA](file:///e:/CPNS/docs/testing-strategy.md)
