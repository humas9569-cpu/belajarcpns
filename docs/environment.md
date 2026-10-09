# Environment Configuration — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS DevOps & Engineering Team

Dokumen ini mendokumentasikan daftar variabel lingkungan (*Environment Variables*) yang dibutuhkan untuk menjalankan aplikasi di lingkungan pengembangan lokal (*Local Development*) dan produksi (*Vercel Deployment*).

---

## 1. Daftar Variabel Lingkungan

| Nama Variabel | Wajib? | Lingkup | Deskripsi & Contoh Nilai |
|---|:---:|:---:|---|
| `DATABASE_URL` | Ya | Server | Connection string pooled Neon PostgreSQL.<br>`postgresql://user:pass@ep-xyz-pooler.region.neon.tech/cpns_db?sslmode=require` |
| `DIRECT_URL` | Ya | Server (Prisma Migration) | Connection string langsung Neon untuk eksekusi migrasi skema.<br>`postgresql://user:pass@ep-xyz.region.neon.tech/cpns_db?sslmode=require` |
| `SESSION_SECRET` | Ya | Server | Kunci rahasia minimal 32 karakter untuk enkripsi kuki sesi.<br>`d03b9f84e27b9c1074a382cf891b94e7...` |
| `NEXT_PUBLIC_APP_URL` | Ya | Klien & Server | URL basis aplikasi web.<br>`http://localhost:3000` (Dev) atau `https://simulasi-cpns.vercel.app` (Prod) |
| `ADMIN_INITIAL_EMAIL` | Opsional | Server (Bootstrap Seed) | Email untuk inisialisasi akun administrator pertama saat seed.<br>`admin@simulasicpns.id` |
| `ADMIN_INITIAL_PASSWORD` | Opsional | Server (Bootstrap Seed) | Password awal untuk akun administrator saat seed perdana. |

---

## 2. Panduan Setup Database Neon

1. Buat akun gratis di [neon.tech](https://neon.tech).
2. Buat proyek baru dengan nama `cpns-skd-simulation`.
3. Salin connection string dari dashboard Neon:
   * Pilih opsi **Connection Pooling** (PgBouncer) untuk disalin ke `DATABASE_URL`.
   * Pilih opsi **Direct Connection** untuk disalin ke `DIRECT_URL`.
4. Jalankan perintah migrasi dan seed lokal:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
