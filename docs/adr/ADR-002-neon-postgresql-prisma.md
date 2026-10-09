# ADR-002: Pemilihan Neon Serverless PostgreSQL dan Prisma ORM

* **Status**: Diterima
* **Tanggal**: 2026-10-09
* **Pengambil Keputusan**: Database & Backend Architecture Team

## Konteks & Masalah
Diperlukan basis data relasional untuk menyimpan ribuan butir soal SKD, relasi opsi berbobot, snapshot hasil ujian, dan data pengguna dengan batasan anggaran $0 (Free-tier friendly MVP) serta ketahanan terhadap eksekusi serverless Vercel.

## Opsi yang Dipertimbangkan
1. **Neon Serverless PostgreSQL**: 1 GB storage gratis, compute auto-sleep ke nol, tanpa pemadaman paksa 7 hari, pooler bawaan.
2. **Supabase PostgreSQL**: 500 MB DB + 1 GB storage, namun memiliki aturan pause otomatis jika tidak ada kueri selama 7 hari berturut-turut.
3. **SQLite Lokal**: Tidak skalabel dan tidak persisten pada runtime serverless Vercel.

## Keputusan yang Diambil
Memilih **Neon Serverless PostgreSQL** dipadukan dengan **Prisma ORM** karena:
* Menghindari risiko proyek tertidur (inactivity pause) yang merusak pengalaman pengguna saat aplikasi tidak dibuka selama seminggu.
* Memiliki native PgBouncer connection pooler yang mencegah error kehabisan koneksi saat lonjakan kueri serentak di Vercel Functions.
* Prisma ORM memberikan migrasi skema deklaratif dan query client bertipe ketat.

## Konsekuensi
* **Positif**: Skema aman dari SQL Injection, database selalu siap merespons (zero-pause), kompatibel penuh dengan Vercel.
* **Tantangan**: Karena Neon tidak menyediakan object/file storage bawaan, kebutuhan gambar soal dialihkan ke abstraksi CDN eksternal (lihat ADR-005).
