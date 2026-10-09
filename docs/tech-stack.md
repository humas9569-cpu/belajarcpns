# Technology Stack — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint B)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

Dokumen ini mendokumentasikan spesifikasi pustaka, runtime, basis data, dan pertimbangan pemilihan teknologi yang digunakan dalam proyek.

---

## 1. Matriks Teknologi Utama

| Lapisan / Komponen | Teknologi Terpilih | Versi Target | Alasan & Peran Teknis |
|---|---|---|---|
| **Runtime & Framework** | Next.js (App Router) | v15.x / LTS | Server Components untuk efisiensi transfer data, Server Actions untuk mutasi aman tanpa ekspos API publik terbuka. |
| **Bahasa Pemrograman** | TypeScript | v5.x (Strict) | Mencegah bug runtime, pengetikan ketat pada model soal SKD dan skema penilaian bobot. |
| **Styling & Token** | Tailwind CSS | v3.4.x / LTS | Utilitas styling terstruktur, integrasi variabel CSS design token, dukungan dark mode dan responsive prefix. |
| **Komponen UI Dasar** | shadcn/ui (Radix Primitives) | Terbaru | Aksesibilitas bawaan (WCAG/WAI-ARIA), kontrol penuh atas kode komponen lokal, tanpa beban bundle dependensi tertutup. |
| **Pola Layout Tambahan** | Preline UI | v2.x | Pola layout dashboard modular dan referensi komponen visual yang melengkapi shadcn/ui tanpa duplikasi komponen. |
| **Animasi & Transisi** | Motion (`motion/react` / Framer) | Terbaru | Animasi kartu interaktif, transisi drawer mobile, dan drawer review dengan dukungan `prefers-reduced-motion`. |
| **Visualisasi Data** | Recharts | v2.x | Grafik performa nilai peserta vs passing grade dan grafik distribusi analitik platform di panel admin. |
| **Formulir & Validasi** | React Hook Form + Zod | Terbaru | Validasi input skema terpadu (klien & server), penanganan form pendaftaran dan editor butir soal admin. |
| **Database Relasional** | Neon Serverless PostgreSQL | PostgreSQL 16 | Free-tier 1 GB storage, compute auto-sleep ke zero (hemat kuota), tidak ada pemadaman paksa 7 hari, pooler PgBouncer bawaan. |
| **ORM & Database Client** | Prisma ORM | v5.x / v6.x | Pemodelan skema deklaratif, migration engine terstruktur, type-safe query client yang kebal SQL Injection. |
| **Autentikasi & RBAC** | Database-Backed Cookie Session | Kustom / Auth.js | Keamanan sesi tingkat server dengan HTTP-Only cookie, password hashing Bcrypt/Argon2, kontrol peran `PARTICIPANT` dan `ADMIN`. |
| **Penyimpanan Media Gambar** | CDN / Cloudinary / Asset URL | Sesuai Kebutuhan | Menampung aset visual soal figural TIU & diagram TKP via kolom `imageUrl` tanpa membebani kuota PostgreSQL Neon. |
| **Platform Deployment** | Vercel | Production | Native serverless execution untuk Next.js App Router, global edge caching untuk landing page dan modul belajar publik. |

---

## 2. Analisis Keputusan & Evaluasi Dependensi

### 2.1. Prisma ORM + Neon Connection Pooling
Serverless functions di Vercel dapat membuat koneksi database baru pada setiap eksekusi konkuren yang tinggi. Menggunakan koneksi langsung (*direct connection*) dapat dengan cepat menghabiskan kuota koneksi PostgreSQL. 
* **Solusi**: Menggunakan URL koneksi ber-pooler Neon (`-pooler.region.neon.tech`) yang memanfaatkan PgBouncer terintegrasi.
* **Hasil**: Koneksi tetap stabil, tidak terkena `connection limit reached`, dan kompatibel penuh dengan query engine Prisma.

### 2.2. Kombinasi shadcn/ui dan Preline UI
* **Kebijakan Integrasi**: Komponen interaktif yang memerlukan state aksesibilitas kompleks (Dialog, Accordion, Dropdown, Tooltip, Select) dikelola secara eksklusif menggunakan **shadcn/ui**.
* **Penggunaan Preline**: Digunakan sebagai acuan pola layout (kartu metrik dashboard, sidebar vertikal layout, dan tabel admin) yang ditulis langsung menggunakan kelas utilitas Tailwind murni, sehingga tidak terjadi benturan JavaScript ganda di sisi browser.

### 2.3. Strategi Aset Gambar (Catatan Khusus Sesuai Arahan Pengguna)
Karena Neon adalah basis data relasional murni tanpa penyimpanan objek berkas (object storage):
1. Skema entitas `Question` memiliki kolom opsional `imageUrl: String?` dan `imageAlt: String?`.
2. Admin dapat memasukkan tautan gambar langsung (URL CDN, Cloudinary, ImgBB, atau Cloudflare R2).
3. Untuk dataset bawaan (seed database), gambar figural disimpan secara aman di folder `/public/images/soal/` aplikasi.
4. Input form admin dilengkapi validasi URL Zod dan pratinjau (*live preview*) sebelum data disimpan.
