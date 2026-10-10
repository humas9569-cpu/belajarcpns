# MEMORI PROYEK — CPNS SKD SIMULATION PLATFORM

* **Status**: Aktif
* **Versi**: 1.0.0
* **Terakhir Diperbarui**: 2026-10-10
* **Aplikasi Live**: https://cpns-skd.vercel.app

---

## 1. Ikhtisar & Arsitektur Singkat
Platform SaaS Simulasi Ujian SKD CPNS berbasis Computer Assisted Test (CAT) resmi BKN. Dibangun menggunakan Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS, Prisma ORM, dan PostgreSQL Neon Cloud Serverless.
* **Serverless Region**: `sin1` (Singapura) — satu region dengan Neon AWS `ap-southeast-1`.
* **Database Pooler**: PgBouncer via `DATABASE_URL`.

---

## 2. Indeks Berkas Memori (`memori/`)
* [kesepakatan.md](file:///e:/CPNS/memori/kesepakatan.md): Register 13 batasan arsitektur tetap (KS-001 s/d KS-013).
* [fitur-terlindungi.md](file:///e:/CPNS/memori/fitur-terlindungi.md): Registri fitur Terkunci (Immutable) & Jaga (Guarded).
* [peta-fitur.md](file:///e:/CPNS/memori/peta-fitur.md): Peta keterkaitan fitur ke rute, komponen, API, dan model DB (analisis CodeGraph).
* [status.md](file:///e:/CPNS/memori/status.md): Status terkini milestone, kesehatan build, dan titik berhenti.
* [log-sesi.md](file:///e:/CPNS/memori/log-sesi.md): Log ringkasan sesi kerja & serah-terima antar sesi.
* [pertanyaan-terbuka.md](file:///e:/CPNS/memori/pertanyaan-terbuka.md): Isu atau keputusan desain yang menunggu konfirmasi pengguna.
* [arsip/](file:///e:/CPNS/memori/arsip): Berkas memori dan kesepakatan historis yang telah digantikan.

---

## 3. Batasan Kritis (Ringkasan Invarian)
1. **Zero-Leak Policy**: Kunci jawaban (`isCorrect`), bobot TKP (`scoreWeight`), dan `explanation` DILARANG disertakan di endpoint ujian aktif (`/api/exam/[attemptId]/questions`).
2. **Participant Shell Sidebar-Only**: Rute `/dashboard/*` DILARANG memiliki top navbar/header. Seluruh navigasi berpusat pada Sidebar vertikal.
3. **Penilaian Berbobot TKP**: Soal TKP dinilai bertingkat 1 sampai 5 poin (bukan biner).
4. **Collapsible Review Card**: Seluruh kartu pembahasan pada `/dashboard/hasil/[attemptId]` wajib berstatus **COLLAPSED (TERTUTUP)** secara default.
5. **Dukungan Gambar Soal**: Field `imageUrl` didukung untuk soal figural TIU & diagram TKP via `/public/assets/soal/`.
6. **Optimasi Latensi**: Region Vercel `sin1`, kueri sesi `getCurrentUser()` dibungkus `React.cache()`, suspense `loading.tsx` aktif, prefetch aktif.
7. **Portabilitas Basis Data**: Standar PostgreSQL murni terjaga agar siap dimigrasikan ke VPS mandiri jika beralih langganan di masa depan.
8. **Skalabilitas Regulasi BKN**: Passing grade, jumlah soal, dan durasi wajib dinamis per paket (`ExamPackage`) untuk adaptasi kebijakan baru (misal: 2027+).

---

## 4. Peran & Pemilik Keputusan
* **Pemilik Produk & Keputusan Final**: User (**Lukman Adiansyah**) — Otoritas tunggal atas seluruh arsitektur dan produk (KS-011).
* **AI Assistant**: Melaksanakan tugas berdasar PRD, Roadmap, dan Kesepakatan. Dilarang menghapus atau merombak fitur terlindungi tanpa persetujuan eksplisit.
