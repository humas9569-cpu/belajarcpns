# Dokumen Discovery — CPNS SKD Simulation SaaS Platform

* **Status**: Draft
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

---

## 1. Latar Belakang & Masalah
Seleksi Kompetensi Dasar (SKD) Calon Pegawai Negeri Sipil (CPNS) menggunakan sistem Computer Assisted Test (CAT) dengan standar kelulusan passing grade ketat yang mencakup tiga domain kompetensi:
1. **Tes Wawasan Kebangsaan (TWK)**: Pengujian pemahaman ideologi, konstitusi, sejarah, dan sistem ketatanegaraan.
2. **Tes Intelegensia Umum (TIU)**: Kemampuan verbal, numerik, dan penalaran logis/analitis/figural.
3. **Tes Karakteristik Pribadi (TKP)**: Pengukuran integritas, profesionalisme, dan pelayanan publik menggunakan skala skor berbobot (1 sampai 5), bukan benar/salah biner.

### Masalah Utama yang Dihadapi Calon Peserta
* **Simulasi Statis & Palsu**: Banyak aplikasi simulasi di internet hanya menyediakan kuis statis berbasis frontend dengan kunci jawaban yang bocor di network tab / inspect element.
* **Tuntutan Pembobotan TKP**: Penilaian TKP sering salah diimplementasikan sebagai jawaban benar/salah biasa, bukan penilaian bertingkat (skala 1–5).
* **Spoiler Pembahasan**: Mayoritas aplikasi langsung menampilkan kunci jawaban begitu ujian selesai, sehingga peserta kehilangan kesempatan untuk mengkaji ulang secara mandiri. Peserta membutuhkan fitur peninjauan tertutup (**collapsible answer review**) agar dapat membuka pembahasan soal demi soal secara sengaja.
* **Kebutuhan Layout Khusus**: Peserta memerlukan antarmuka dashboard bebas distraksi dengan layout **Sidebar-Only** (tanpa header atas konvensional) serta engine ujian yang mensimulasikan tekanan waktu resmi (100 menit untuk 110 soal).

---

## 2. Visi Produk & Solusi
Membangun platform SaaS berbasis web yang siap produksi (production-minded MVP) untuk simulasi SKD CPNS dengan:
* **Real Backend & Database Relasional**: Menggunakan PostgreSQL (Neon Serverless) dengan Prisma ORM untuk menjamin integritas data peserta, bank soal, dan riwayat ujian.
* **Kerahasiaan Kunci Jawaban**: Kunci jawaban, skor opsi TKP, dan pembahasan tidak pernah dikirim ke browser selama ujian berlangsung.
* **Engine Ujian Berbasis Server**: Validasi batas waktu (deadline) dihitung di server untuk mencegah kecurangan manipulasi jam lokal browser.
* **Pusat Belajar & Bank Soal Terkelola**: Dilengkapi materi belajar kaya teks dan panel admin terpisah untuk manajemen soal, paket ujian, dan pengguna.

---

## 3. Profil Pengguna (User Personas)

### Persona 1: Peserta Ujian (Participant)
* **Peran**: Calon peserta CPNS yang mendaftar di platform untuk berlatih dan mengukur kesiapan SKD.
* **Kebutuhan Utama**:
  * Mengikuti simulasi ujian SKD dengan komposisi resmi (30 TWK, 35 TIU, 45 TKP = 110 soal, 100 menit).
  * Autosave progresif jawaban saat berpindah soal tanpa takut kehilangan progres saat reload/koneksi terputus sesaat.
  * Mengetahui rincian skor per kategori dan status kelulusan passing grade.
  * Membuka pembahasan soal secara tersembunyi (collapsible review) agar tidak terkena spoiler jawaban.
  * Membaca modul materi TWK, TIU, dan TKP.

### Persona 2: Administrator Platform (Admin)
* **Peran**: Pengelola konten, bank soal, dan operasional platform.
* **Kebutuhan Utama**:
  * Mengelola akun peserta (melihat riwayat, mengubah status, aktivasi/suspend).
  * Membuat dan memperbarui bank soal dengan opsi pembobotan TKP (1–5) dan tagging topik/kategori.
  * Menyusun paket ujian (menentukan durasi, jumlah soal, aturan ambang batas kelulusan).
  * Mempublikasikan materi belajar baru.
  * Memantau analitik platform (distribusi skor, jumlah peserta aktif, statistik paket ujian).

---

## 4. Batasan & Lingkup Proyek

### Dalam Lingkup (MVP):
1. Landing page publik responsif (Hero CTA, preview fitur, breakdown TWK/TIU/TKP, FAQ, footer).
2. Sistem Autentikasi lengkap (Register, Login, Logout, Forgot/Reset Password, RBAC `PARTICIPANT` vs `ADMIN`).
3. Participant Shell dengan arsitektur **Sidebar-Only** (tanpa top header/navbar).
4. Participant Dashboard dengan metrik performa nyata dan grafik Recharts.
5. Exam Engine interaktif (Timer server-authoritative, question navigator, ragu-ragu/mark-for-review, progressive save, idempotent submission).
6. Scoring Engine resmi (TWK, TIU, TKP 1-5 poin, passing grade threshold yang dapat dikonfigurasi).
7. Fitur Khusus: **Collapsible Answer Review** (semua kartu tertutup default, filter status, buka/tutup selektif).
8. Pusat Materi Belajar terstruktur (TWK, TIU, TKP) dengan tracking progres.
9. Area Khusus Administrator (`/admin/*`) dengan layout dan sistem navigasi terpisah.
10. Database relasional PostgreSQL di Neon dengan Prisma ORM, migration teruji, dan seed data realistis.

### Di Luar Lingkup (Ditunda Pasca-MVP):
1. Integrasi gateway pembayaran online dan paket langganan berbayar (Free/Open Access untuk MVP).
2. Ujian figural interaktif berbasis canvas dinamis (soal bergambar tetap didukung via image URL/asset).
3. Social login (Google/GitHub OAuth) — fokus MVP pada credential database-backed auth yang aman.

---

## 5. Keputusan Teknis Awal & Catatan Khusus

| Aspek | Pilihan | Alasan & Catatan |
|---|---|---|
| **Database** | Neon Serverless PostgreSQL | Kuota gratis 1 GB storage, compute auto-sleep ke zero (hemat kuota), tidak ada pemadaman paksa 7 hari, pooler bawaan aman untuk Vercel Serverless. |
| **ORM** | Prisma ORM | Pemodelan skema bertipe ketat (TypeScript), migrasi terstruktur, integrasi query type-safe. |
| **Framework** | Next.js (App Router) + TS | Server Components untuk efisiensi data, Server Actions/Route Handlers untuk proteksi mutasi. |
| **Styling & UI** | Tailwind CSS + shadcn/ui + Preline UI | Komponen interaktif berbasis Radix/shadcn, pola layout modular dari Preline, estetika profesional & modern. |
| **Animasi & Grafik**| Motion (Framer) + Recharts | Transisi halus, visualisasi data performa peserta & analitik admin. |
| **Penyimpanan Gambar Soal (Catatan Khusus)** | Abstraksi Asset Media / Eksternal CDN | Neon tidak memiliki object storage bawaan. Soal bergambar (TIU figural, diagram kasus TKP) akan didukung via field `imageUrl` dengan opsi integrasi CDN gratis (misal Cloudflare R2 / Cloudinary / public storage). Mekanisme ini dirancang fleksibel sejak awal pembuatan skema. |

---

## 6. Pertanyaan Terbuka & Item TBD
1. `[TBD: CDN Provider Gambar]` Memilih antara Cloudinary Free Tier (25 GB bandwith), Cloudflare R2 Free (10 GB storage), atau Uploadthing untuk penyimpanan langsung dari panel admin.
2. `[TBD: Baseline Passing Grade]` Menetapkan nilai default ambang batas SKD resmi mengacu pada KepmenPANRB tahun berjalan (misal TWK: 65, TIU: 80, TKP: 166).
