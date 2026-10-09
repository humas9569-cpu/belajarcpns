# CI/CD Pipeline & Deployment Strategy — CPNS SKD Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS DevOps & Engineering Team

Dokumen ini mendefinisikan alur integrasi berkelanjutan (*Continuous Integration*) dan penerapan otomatis (*Continuous Deployment*) ke platform Vercel.

---

## 1. Alur Pipeline GitHub Actions (`.github/workflows/ci.yml`)

Setiap *pull request* ke branch `main` wajib lolos tahapan otomatis berikut sebelum dapat di-merge:

1. **Lint & Formatting**:
   ```bash
   npm run lint
   ```
2. **Type Check**:
   ```bash
   npx tsc --noEmit
   ```
3. **Unit & Integration Tests**:
   ```bash
   npm run test
   ```
4. **Dry-Run Production Build**:
   ```bash
   npm run build
   ```

---

## 2. Strategi Penerapan Vercel & Migrasi Basis Data

* **Preview Deployment**: Setiap PR menghasilkan preview environment di Vercel untuk pengujian UI/UX fungsional.
* **Production Deployment**: Merge ke branch `main` memicu deployment produksi.
* **Prosedur Migrasi Aman**:
  * Build command di Vercel dikonfigurasi:
    ```bash
    npx prisma migrate deploy && next build
    ```
  * Menjamin tabel PostgreSQL di Neon telah tersinkronisasi sebelum versi aplikasi baru aktif melayani pengguna.
