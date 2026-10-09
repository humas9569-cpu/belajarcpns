# ADR-005: Strategi Penyimpanan Aset Gambar Soal Figural dan Diagram

* **Status**: Diterima
* **Tanggal**: 2026-10-09
* **Pengambil Keputusan**: Full-Stack Architecture Team

## Konteks & Masalah
Ujian SKD CPNS memiliki butir-butir soal yang wajib menampilkan gambar, seperti:
1. **TIU Figural**: Serial gambar, analogi gambar, ketidaksamaan gambar, dan jaring-jaring kubus.
2. **TKP / TWK Kasus**: Diagram alur pelayanan publik, struktur organisasi, dan infografis kebijakan.
Basis data Neon Serverless PostgreSQL yang dipilih berstatus *text/relational-only* dan tidak memiliki object storage bawaan (berbeda dengan Supabase).

## Keputusan yang Diambil
1. **Pemodelan Data Relasional**:
   * Entitas `Question` dibekali atribut `imageUrl: String?` dan `imageAlt: String?`.
   * Model bersifat agnostik terhadap lokasi fisik berkas, hanya menyimpan URL aman (HTTPS) atau relative path.
2. **Strategi Penyimpanan Lapisan Media**:
   * **Tahap MVP & Dataset Bawaan (Seed)**: Gambar diagram dan figural bawaan disimpan di direktori `/public/assets/soal/` aplikasi Next.js dan disajikan melalui Vercel Edge CDN secara instan tanpa biaya tambahan.
   * **Tahap Input Admin Dinamis**: Form editor soal menyediakan field URL gambar yang divalidasi skema Zod dengan fitur *Live Preview*.
   * **Opsi Integrasi Eksternal Gratis**: Direkomendasikan menghubungkan penyedia Object Storage gratis seperti **Cloudflare R2** (10 GB gratis selamanya, tanpa biaya egress bandwidth) atau **Cloudinary Free Tier** saat fitur unggah langsung (file drag-and-drop) diaktifkan di admin panel pasca-MVP.

## Konsekuensi
* **Positif**: Basis data Neon tetap sangat ringan (jauh di bawah batas 1 GB), tidak terbebani binary data BLOB, biaya hosting media tetap $0/bulan.
* **Tantangan**: Admin perlu memasukkan tautan gambar yang valid saat menambahkan soal bergambar baru. Form editor wajib dilengkapi validasi format dan fallback UI jika gambar gagal dimuat (*broken image fallback*).
