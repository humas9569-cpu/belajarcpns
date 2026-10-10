# Agent Guidelines & Memory — CPNS SKD Simulation Platform

Dokumen ini merupakan panduan operasional wajib bagi seluruh agen kecerdasan buatan (AI Assistant) yang bekerja di dalam repositori ini.

---

## 1. Aturan Mutlak & Batasan Arsitektur (Hard Constraints)

1. **Zero-Leak Answer Policy**:
   * Selama `ExamAttempt.isCompleted == false`, agen **DILARANG KERAS** menyertakan field `isCorrect`, `scoreWeight` (pada opsi TKP), dan `explanation` pada kueri atau respons API ujian aktif.
2. **Participant Shell — Sidebar-Only**:
   * Area peserta (`/dashboard/*`) **TIDAK BOLEH MEMILIKI TOP NAVBAR / HEADER ATAS**. Seluruh navigasi, indikator pengguna, dan tombol keluar berpusat pada Sidebar vertikal.
3. **Penilaian Berbobot TKP (Wajib Skala 1–5)**:
   * Soal TKP tidak boleh dinilai dengan logika biner benar/salah. Setiap opsi A–E memiliki bobot nilai integer 1 sampai 5 poin.
4. **Collapsible Answer Review (Tertutup Default)**:
   * Pada halaman hasil ujian (`/dashboard/hasil/[attemptId]`), seluruh kartu pembahasan soal wajib berstatus **COLLAPSED (TERTUTUP)** secara default saat pertama kali dimuat. Dilarang membuka kartu otomatis.
5. **Dukungan Gambar Soal (Catatan Khusus)**:
   * Basis data Neon adalah PostgreSQL relasional murni. Entitas `Question` memiliki field `imageUrl: String?`. Soal figural/diagram didukung via URL aman dan aset lokal `/public/assets/soal/`.
6. **Integritas Skema & Basis Data**:
   * Jangan mengubah skema `prisma/schema.prisma` tanpa membuat migrasi yang kompatibel. Gunakan connection pooler PgBouncer untuk `DATABASE_URL`.
7. **Type-Safety & Zero-Lazy Placeholder**:
   * Dilarang menggunakan tipe `any`. Dilarang meninggalkan komentar malas seperti `// TODO: implement later` pada alur fungsional kritis.
8. **UI Anti-Slop Enforcement**:
   * Maksimal 1 tombol primary per view.
   * Tidak boleh menggunakan card filler kosong semata demi simetri grid.
   * Bahasa antarmuka wajib Bahasa Indonesia baku tanpa percampuran dwibahasa dalam satu label.

---

## 2. Prosedur Pelaksanaan Tugas (Task Execution Protocol)

1. **Periksa Memori Proyek**: Sebelum merancang atau memodifikasi kode, agen wajib membaca berkas memori di [memori/README.md](file:///e:/CPNS/memori/README.md), khususnya [kesepakatan.md](file:///e:/CPNS/memori/kesepakatan.md) dan [fitur-terlindungi.md](file:///e:/CPNS/memori/fitur-terlindungi.md).
2. **Rujuk Roadmap & Tugas**: Sebelum mengimplementasikan fitur baru, periksa dan rujuk ID tugas terkait di [tasks.md](file:///e:/CPNS/tasks.md).
3. **Pembaruan Status**: Setelah menyelesaikan tugas dan memverifikasi fungsionalitasnya, perbarui status tugas di [tasks.md](file:///e:/CPNS/tasks.md) dari `- [ ]` menjadi `- [x]` dan sinkronkan ke [memori/status.md](file:///e:/CPNS/memori/status.md).
4. **Selalu Rujuk Spesifikasi Resmi**:
   * Pusat Memori Proyek: [memori/README.md](file:///e:/CPNS/memori/README.md)
   * Kebutuhan Produk: [prd.md](file:///e:/CPNS/prd.md)
   * Arsitektur Sistem: [architecture.md](file:///e:/CPNS/architecture.md)
   * Desain & UI: [design-system.md](file:///e:/CPNS/design-system.md)
   * Skema Data: [docs/database.md](file:///e:/CPNS/docs/database.md)
   * Kontrak API: [docs/api-spec.md](file:///e:/CPNS/docs/api-spec.md)

---

## 3. Memori Proyek (WAJIB)

1. Awal sesi: jalankan `/mem-baca` (baca [`memori/MEMORI.md`](file:///e:/CPNS/memori/MEMORI.md)).
2. Sebelum menghapus, mengganti nama, memindahkan, atau mengubah perilaku fitur apa pun: jalankan `/mem-cek-dampak`. Jangan menghapus karena dianggap "tidak terpakai".
3. Fitur di [`memori/fitur-terlindungi.md`](file:///e:/CPNS/memori/fitur-terlindungi.md) tidak boleh dihapus atau diubah tanpa izin eksplisit pengguna di percakapan.
4. Saat pengguna menyepakati sesuatu, usulkan `/mem-simpan`.
5. Setelah mengubah kode: `/mem-periksa-diff`. Akhir sesi: `/mem-serah-sesi`.


