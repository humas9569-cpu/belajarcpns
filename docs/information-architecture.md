# Information Architecture & Sitemap — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint B)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

Dokumen ini mendefinisikan peta struktur halaman, hierarki rute, alur pengguna (*User Flows*), dan spesifikasi navigasi sistem.

---

## 1. Peta Rute Aplikasi (Sitemap)

```
/ (Landing Page Publik)
├── /login (Masuk Akun Peserta)
├── /register (Pendaftaran Akun Baru)
├── /forgot-password (Permintaan Reset Sandi)
├── /reset-password (Input Sandi Baru via Token)
│
├── /dashboard (Participant Shell — SIDEBAR ONLY)
│   ├── /dashboard (Ringkasan Skor, Jam Belajar, Tren Kemajuan)
│   ├── /dashboard/ujian (Katalog Paket Simulasi SKD)
│   │   └── /dashboard/ujian/[examId] (Petunjuk Teknis & Tombol Mulai)
│   │       └── /dashboard/ujian/[examId]/kerjakan (Ruang Ujian CAT & Countdown Timer)
│   ├── /dashboard/hasil/[attemptId] (Hasil Ujian & Collapsible Answer Review)
│   ├── /dashboard/riwayat (Daftar Riwayat Ujian Lengkap & Analisis Nilai)
│   ├── /dashboard/materi (Katalog Modul Belajar Mandiri)
│   │   ├── /dashboard/materi/twk (Tes Wawasan Kebangsaan)
│   │   ├── /dashboard/materi/tiu (Tes Intelegensia Umum)
│   │   └── /dashboard/materi/tkp (Tes Karakteristik Pribadi)
│   ├── /dashboard/profil (Data Diri & Statistik Peserta)
│   └── /dashboard/pengaturan (Preferensi Akun & Ganti Kata Sandi)
│
└── /admin (Admin Shell — Panel Terpisah)
    ├── /admin/login (Pintu Masuk Terisolasi Khusus Administrator)
    ├── /admin (Dashboard Analisis Platform Global & Grafik Recharts)
    ├── /admin/pengguna (Manajemen Akun Peserta, Status Suspend, Riwayat)
    ├── /admin/soal (Bank Soal TWK, TIU, TKP)
    │   ├── /admin/soal/tambah (Editor Soal Baru, Bobot Opsi, & URL Gambar)
    │   └── /admin/soal/[questionId] (Ubah / Perbarui Butir Soal)
    ├── /admin/paket-ujian (Penyusun Paket Ujian & Konfigurasi Passing Grade)
    ├── /admin/materi (Manajemen Modul Belajar & Status Publikasi)
    ├── /admin/hasil-ujian (Monitoring Capaian & Rekapitulasi Hasil Ujian)
    └── /admin/pengaturan (Pengaturan Platform & Audit Log Aktivitas)
```

---

## 2. Diagram Alur Pengguna (Mermaid User Flows)

### 2.1. Alur Autentikasi & Pemisahan Role
```mermaid
flowchart TD
    Start([Pengunjung Membuka Web]) --> Landing["Halaman Depan (/)"]
    Landing --> AuthChoice{"Pilih Aksi"}
    
    AuthChoice -->|Daftar| Reg["/register"]
    AuthChoice -->|Masuk| Log["/login"]
    
    Reg --> RegSuccess["Akun Dibuat (Role: PARTICIPANT)"] --> Log
    Log --> VerifyRole{"Pemeriksaan Role Server"}
    
    VerifyRole -->|PARTICIPANT| Dash["/dashboard (Sidebar-Only Shell)"]
    VerifyRole -->|ADMIN| Adm["/admin (Admin Console)"]
    VerifyRole -->|Akses Ilegal /admin| Forbidden["403 Forbidden / Redirect"]
```

### 2.2. Alur Pelaksanaan Ujian & Review Tertutup
```mermaid
flowchart TD
    P1["Pilih Paket Ujian di /dashboard/ujian"] --> P2["Halaman Instruksi (/dashboard/ujian/[examId])"]
    P2 --> StartExam["Klik 'Mulai Ujian'"]
    
    StartExam --> ServerInit["Server Menetapkan startedAt & expiresAt Mutlak"]
    ServerInit --> ExamRoom["Masuk Ruang Ujian (/kerjakan)"]
    
    ExamRoom --> DoQuestion["Pilih Opsi Jawaban (A-E)"]
    DoQuestion --> AutoSave["Autosave Progresif ke Database (<300ms)"]
    AutoSave --> FlagReview{"Tandai Ragu-Ragu?"}
    FlagReview -->|Ya| MarkFlag["Warna Kuning di Navigator"]
    FlagReview -->|Tidak| NextQ["Pindah Soal Berikutnya"]
    
    NextQ --> CheckTime{"Waktu Habis?"}
    CheckTime -->|Ya| AutoSubmit["Auto-Submit Otoritatif Server"]
    CheckTime -->|Tidak| ReadySubmit{"Peserta Klik 'Selesaikan Ujian'"}
    
    ReadySubmit -->|Konfirmasi Dialog| SubmitAttempt["Finalisasi Transaksi DB & Hitung Skor"]
    AutoSubmit --> SubmitAttempt
    
    SubmitAttempt --> LockExam["Kunci Lembar Jawaban (isCompleted = true)"]
    LockExam --> ResultPage["Halaman Hasil (/dashboard/hasil/[attemptId])"]
    
    ResultPage --> ScoreCard["Tampilkan Skor Total & Status Passing Grade"]
    ScoreCard --> ReviewList["Daftar Soal dalam Keadaan TERTUTUP (COLLAPSED DEFAULT)"]
    ReviewList --> ClickCard["Peserta Klik 'Lihat Pembahasan' pada Soal Pilihan"]
    ClickCard --> RevealDetail["Buka Kunci Jawaban, Bobot TKP & Teks Pembahasan"]
```

---

## 3. Spesifikasi Arsitektur Navigasi Shell

### 3.1. Participant Shell (`/dashboard/*`) — Sidebar-Only
1. **Tidak Ada Top Navbar**: Area atas sepenuhnya bersih dari bilah horizontal; ruang tajuk langsung diisi judul halaman dan konten aktif.
2. **Desktop Sidebar**:
   * Mode Default: Expanded (lebar ~260px) menampilkan logo, nama platform, grup menu navigasi, kartu mini profil peserta di bawah, dan tombol logout.
   * Mode Compact: Icon-only (lebar ~80px) dengan tooltip saat hover ikon.
   * State collapse tersimpan di `localStorage` klien agar persisten saat berganti halaman.
3. **Mobile Drawer**:
   * Pada resolusi layar < 768px, sidebar disembunyikan.
   * Tombol floating hamburger trigger disediakan di sudut kiri atas layar.
   * Saat ditekan, muncul drawer geser dari kiri ber-backdrop semi-transparan dengan animasi mulus Framer Motion.

### 3.2. Admin Shell (`/admin/*`)
1. Menggunakan layout dashboard administrasi terpisah dengan breadcrumb navigasi, panel metrik, dan tabel data berpaginasi.
2. Terisolasi total dari route handler peserta untuk mencegah kebocoran state layout.
