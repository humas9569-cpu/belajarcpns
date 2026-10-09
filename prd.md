# Product Requirements Document (PRD) — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint A)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

---

## 1. Visi & Tujuan Produk

Platform SaaS simulasi ujian Seleksi Kompetensi Dasar (SKD) Calon Pegawai Negeri Sipil (CPNS) berbasis Computer Assisted Test (CAT). Platform dirancang untuk menyajikan pengalaman ujian yang realistis, aman, dan mendidik bagi peserta di seluruh Indonesia, didukung backend relasional dan arsitektur siap produksi (*production-minded MVP*).

Bahasa antarmuka utama adalah **Bahasa Indonesia** dengan format tanggal, angka, dan mata uang sesuai standar Indonesia.

---

## 2. Pengguna & Matriks Hak Akses (RBAC)

Platform memisahkan secara ketat dua peran utama pada level server dan basis data:

| Fitur / Modul | Tamu (Public) | Peserta (`PARTICIPANT`) | Administrator (`ADMIN`) |
|---|:---:|:---:|:---:|
| Landing Page & FAQ | ✅ Baca | ✅ Baca | ✅ Baca |
| Registrasi & Login Mandiri | ✅ Akses | ❌ Sudah Login | ❌ Sudah Login |
| Participant Shell (Sidebar-Only) | ❌ | ✅ Akses Penuh | ❌ (Dialihkan ke Admin) |
| Mengerjakan Ujian & Simpan Jawaban | ❌ | ✅ Hanya Ujian Sendiri | ❌ (Akses via Preview) |
| Melihat Hasil & Review Collapsible | ❌ | ✅ Hanya Hasil Sendiri | ✅ Akses Audit/Hasil |
| Membaca Materi Belajar | ❌ | ✅ Materi Published | ✅ Akses Published/Draft |
| Admin Dashboard (`/admin`) | ❌ Ditolak | ❌ Ditolak (403/Redirect) | ✅ Akses Penuh |
| CRUD Bank Soal & Paket Ujian | ❌ Ditolak | ❌ Ditolak (403) | ✅ Akses Penuh |
| Manajemen Akun Pengguna & Audit Log | ❌ Ditolak | ❌ Ditolak (403) | ✅ Akses Penuh |

*Catatan Keamanan*: Hak akses `ADMIN` tidak pernah dapat diberikan melalui registrasi publik. Inisialisasi admin pertama dilakukan melalui skrip bootstrap CLI/seed yang aman.

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### 3.1. Autentikasi & Pengguna (FR-AUTH)
* **FR-AUTH-001 (Registrasi)**: Pengguna dapat mendaftar dengan nama lengkap, email unik, dan password kuat. Role otomatis disetel ke `PARTICIPANT`.
* **FR-AUTH-002 (Autentikasi & Sesi)**: Login menggunakan kredensial email dan password terenkripsi. Sesi disimpan dalam HTTP-Only secure cookie.
* **FR-AUTH-003 (Pemulihan Sandi)**: Alur lupa password dan reset password berbasis token aman dengan masa kedaluwarsa.
* **FR-AUTH-004 (Proteksi Rute Server)**: Pemeriksaan peran (RBAC) dilakukan pada level Server Component, Route Handlers, dan Server Actions.
* **FR-AUTH-005 (Manajemen Profil)**: Peserta dapat memperbarui data profil dasar (nama, nomor kontak, preferensi tampilan) dan mengganti kata sandi.

### 3.2. Antarmuka Peserta — Sidebar-Only Shell (FR-SHELL)
* **FR-SHELL-001 (Tanpa Top Header)**: Area aplikasi peserta (`/dashboard/*`) **TIDAK MENGGUNAKAN** navbar/header atas konvensional. Seluruh navigasi, indikator rute, identitas profil, dan tombol logout berpusat di sidebar.
* **FR-SHELL-002 (Sidebar Desktop Responsif)**: Mendukung mode *expanded* dan mode *compact (icon-only)* dengan tooltip informatif saat hover. State preferensi disimpan di browser storage.
* **FR-SHELL-003 (Drawer Mobile)**: Pada layar perangkat bergerak (mobile/tablet), sidebar berubah menjadi drawer geser (*slide-out*) dengan overlay gelap dan kontrol aksesibilitas ramah sentuh.
* **FR-SHELL-004 (Navigasi Menu)**: Menu navigasi terstruktur:
  * Dashboard Utama (`/dashboard`)
  * Ujian SKD (`/dashboard/ujian`)
  * Riwayat Ujian (`/dashboard/riwayat`)
  * Materi Belajar (`/dashboard/materi` — TWK, TIU, TKP)
  * Profil & Pengaturan Akun (`/dashboard/profil`)

### 3.3. Landing Page Publik (FR-LANDING)
* **FR-LANDING-001 (Struktur Section)**:
  1. Navigation bar publik dengan logo, menu fitur, materi, CTA masuk & daftar.
  2. Hero Section berkarakter dengan headline Bahasa Indonesia yang tajam dan CTA utama ("Mulai Latihan").
  3. Feature Grid: Penjelasan TWK, TIU, TKP, dan simulasi CAT.
  4. Preview Interaktif: Mockup/tangkapan antarmuka ujian CAT dan dashboard peserta.
  5. Alur Latihan (Workflow simulasi 3 langkah).
  6. FAQ interaktif (accordion) seputar materi dan sistem SKD.
  7. Footer lengkap (disclaimer hukum, hak cipta, tautan bantuan).
* **FR-LANDING-002 (Integritas Konten)**: Dilarang menampilkan statistik palsu, testimoni karangan, atau klaim jaminan lolos CPNS.

### 3.4. Dashboard Peserta & Analitik (FR-DASH)
* **FR-DASH-001 (Ringkasan Metrik)**: Menampilkan kartu metrik operasional nyata: Jumlah Ujian Selesai, Skor Tertinggi, Skor Terakhir, dan Estimasi Durasi Belajar.
* **FR-DASH-002 (Grafik Kemajuan Recharts)**: Visualisasi tren nilai dari waktu ke waktu per kategori (TWK, TIU, TKP) terhadap ambang batas kelulusan (*passing grade*).
* **FR-DASH-003 (Riwayat Terkini & CTA Cepat)**: Menampilkan 3-5 aktivitas ujian terakhir dan tombol satu-klik untuk memulai simulasi ujian baru.
* **FR-DASH-004 (Empty State & Skeleton)**: Tampilan status awal yang ramah bagi peserta baru yang belum memiliki riwayat ujian.

### 3.5. Engine Ujian Simulasi CAT (FR-EXAM)
* **FR-EXAM-001 (Alur Mulai Ujian)**: Peserta membaca petunjuk teknis, komposisi soal, durasi waktu, dan aturan penilaian sebelum menekan "Mulai Ujian".
* **FR-EXAM-002 (Batas Waktu Otoritatif Server)**: Server mencatat `startedAt` dan `expiresAt` mutlak. Timer di browser hanya sebagai representasi visual; validasi kedaluwarsa waktu divalidasi mutlak oleh server.
* **FR-EXAM-003 (Antarmuka Bebas Distraksi)**: Tampilan ujian memuat nomor soal, indikator kategori, countdown timer yang jelas, opsi pilihan jawaban (A–E), dan navigasi soal bernomor.
* **FR-EXAM-004 (Navigasi & Status Soal)**: Peta soal (navigator grid) menandai status dengan jelas:
  * Soal sedang aktif
  * Soal sudah dijawab
  * Soal belum dijawab
  * Soal ditandai ragu-ragu (*mark for review*)
* **FR-EXAM-005 (Autosave Progresif)**: Setiap kali peserta memilih atau mengubah jawaban, jawaban dikirim dan disimpan ke server secara asinkron tanpa memuat ulang halaman. Status koneksi/penyimpanan ditampilkan secara transparan.
* **FR-EXAM-006 (Finalisasi & Idempoten)**: Tombol "Selesaikan Ujian" meminta konfirmasi dialog. Server memproses finalisasi secara idempoten (mencegah double-submission) dan mengunci lembar jawaban dari perubahan lebih lanjut.
* **FR-EXAM-007 (Auto-Submit Saat Waktu Habis)**: Jika durasi habis, server secara otomatis memfinalisasi sesi ujian berdasarkan jawaban terakhir yang tersimpan.

### 3.6. Mesin Penilaian SKD & Ambang Batas (FR-SCORE)
* **FR-SCORE-001 (Komposisi Standar SKD)**: Template default menyediakan 110 butir soal:
  * TWK: 30 butir
  * TIU: 35 butir
  * TKP: 45 butir
  * Total durasi: 100 menit
* **FR-SCORE-002 (Aturan Penilaian Objektif TWK & TIU)**:
  * Jawaban Benar: +5 poin (terkonfigurasi)
  * Jawaban Salah: 0 poin
  * Tidak Menjawab: 0 poin
* **FR-SCORE-003 (Penilaian Berbobot TKP)**:
  * Setiap opsi jawaban (A, B, C, D, E) memiliki bobot nilai terpisah antara 1 sampai 5 poin.
  * Tidak menjawab: 0 poin.
* **FR-SCORE-004 (Ambang Batas / Passing Grade Fleksibel)**: Threshold kelulusan disimpan per konfigurasi paket ujian (contoh: TWK >= 65, TIU >= 80, TKP >= 166). Status dinyatakan **Lulus SKD** hanya jika ketiga kategori memenuhi ambang batas secara serentak.
* **FR-SCORE-005 (Immutability Hasil)**: Nilai yang sudah diterbitkan disimpan sebagai snapshot permanen, tidak akan terpengaruh jika bank soal diubah di masa depan.

### 3.7. Fitur Khusus: Collapsible Answer Review (FR-REVIEW)
* **FR-REVIEW-001 (Tertutup secara Default)**: Pada halaman hasil ujian (`/dashboard/hasil/[attemptId]`), seluruh kartu pembahasan soal berada dalam status **TERTUTUP (COLLAPSED)** secara default. Tidak ada kartu yang terbuka otomatis.
* **FR-REVIEW-002 (Ringkasan Awal Bebas Spoiler)**: Peserta dapat melihat ringkasan skor total, skor per kategori, dan status kelulusan tanpa melihat kunci jawaban butir soal.
* **FR-REVIEW-003 (Buka-Tutup Interaktif per Soal)**: Saat peserta mengklik tombol "Lihat Pembahasan" pada kartu soal tertentu:
  * Kartu terbuka menampilkan: Teks lengkap soal, opsi yang dipilih peserta, kunci jawaban benar (untuk TWK/TIU) atau skor bobot opsi (untuk TKP), serta teks pembahasan mendalam.
  * Menutup kembali kartu akan menyembunyikan detail pembahasan tersebut.
* **FR-REVIEW-004 (Filter Peninjauan)**: Menyediakan filter instan:
  * Tampilkan Semua
  * Hanya Jawaban Salah
  * Hanya Jawaban Benar
  * Hanya Soal Tidak Dijawab
  * Filter Kategori (TWK / TIU / TKP)
* **FR-REVIEW-005 (Aksi Masal)**: Menyediakan tombol "Buka Semua Pembahasan" dan "Tutup Semua Pembahasan".
* **FR-REVIEW-006 (Keamanan Kunci Jawaban)**: Kunci jawaban, skor opsi TKP, dan teks pembahasan **DILARANG KERAS** dikirim ke browser peserta sebelum sesi ujian difinalisasi secara resmi oleh server.

### 3.8. Pusat Materi Belajar (FR-LEARN)
* **FR-LEARN-001 (Kategorisasi Materi)**: Modul pembelajaran terbagi rapi ke dalam tiga kanal: TWK, TIU, dan TKP.
* **FR-LEARN-002 (Konten Kaya & Responsif)**: Konten pelajaran disajikan dalam tipografi yang nyaman dibaca, memuat konsep dasar, rumus cepat/tips, dan contoh soal aplikatif.
* **FR-LEARN-003 (Pencarian & Tracking Progres)**: Fitur pencarian judul/topik dan pencatatan status baca peserta.
* **FR-LEARN-004 (Kontrol Publikasi)**: Peserta hanya dapat melihat materi dengan status `PUBLISHED`. Materi draft hanya dapat dilihat oleh admin.

### 3.9. Panel Administrasi Terpisah (FR-ADMIN)
* **FR-ADMIN-001 (Akses Khusus `/admin`)**: Layout, bilah navigasi, dan tema terpisah dari portal peserta. Proteksi ketat RBAC level server.
* **FR-ADMIN-002 (Admin Dashboard)**: Statistik global: total peserta, total bank soal, jumlah paket ujian aktif, total ujian dikerjakan, dan grafik distribusi skor.
* **FR-ADMIN-003 (Manajemen Pengguna)**: Daftar user, pencarian, filter status aktif/suspend, peninjauan riwayat ujian per user, dan tindakan reset akses.
* **FR-ADMIN-004 (CRUD Bank Soal)**:
  * Manajemen butir soal lengkap dengan pemilihan kategori (TWK, TIU, TKP), topik, tingkat kesulitan, teks soal, opsi jawaban (A–E).
  * Penentuan kunci benar untuk TWK/TIU dan skor per opsi (1–5) untuk TKP.
  * **Dukungan Media Gambar**: Field `imageUrl` untuk soal bergambar (figural TIU, diagram TKP) dengan pratinjau langsung.
* **FR-ADMIN-005 (Manajemen Paket Ujian)**: Pembuatan paket latihan, penentuan durasi waktu, pemilihan butir soal, pengaturan ambang batas kelulusan, dan status publikasi (Draft / Published / Archived).
* **FR-ADMIN-006 (Manajemen Materi)**: Editor materi pembelajaran (Draft / Published), kategori, dan urutan topik.
* **FR-ADMIN-007 (Audit Log Keamanan)**: Pencatatan otomatis riwayat aksi admin (perubahan hak akses, pembaruan soal, penerbitan paket ujian).

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

* **NFR-PERF (Kinerja)**: Waktu render awal (LCP) halaman publik & dashboard < 2 detik. Response time penyimpanan jawaban progresif < 300 ms.
* **NFR-SEC (Keamanan)**: Proteksi IDOR pada riwayat hasil ujian, proteksi XSS/CSRF, sanitasi input Zod di setiap endpoint mutasi, hashing password dengan standar industri (bcrypt/argon2).
* **NFR-A11Y (Aksesibilitas)**: Mendukung navigasi keyboard pada ujian (tombol opsi & navigator), kontras warna WCAG AA, dukungan `prefers-reduced-motion`.
* **NFR-REL (Keandalan)**: Mekanisme rekonsiliasi jawaban saat jaringan offline sesaat, submission ujian idempoten di database transaction.
* **NFR-SLOP (UI Anti-Slop)**: Mengikuti standar UI Anti-Slop ketat: hierarki maksimal 1 tombol primary per section, dilarang eyebrow berulang tanpa makna, tidak menggunakan card filler kosong, konsistensi bahasa label (Bahasa Indonesia baku).

---

## 5. Strategi Penyimpanan Gambar Soal (Catatan Khusus Arsitektur)

Sesuai evaluasi free-tier:
* Basis data Neon Serverless menyimpan entitas teks relasional murni.
* Entitas `Question` memiliki kolom opsional `imageUrl: String?` dan `imageAlt: String?`.
* Untuk MVP, aset gambar dapat menggunakan:
  1. URL gambar publik terdistribusi (CDN bebas biaya / Cloudinary Free Tier / Cloudflare R2).
  2. Direktori public asset lokal untuk set soal seed default.
* Admin form menyediakan input URL gambar beserta preview interaktif dan validasi dimensi.

---

## 6. Pertanyaan Terbuka & Item TBD

1. `[TBD: Integrasi Object Storage API]` Menentukan apakah form upload admin memerlukan direct S3/Cloudinary presigned URL atau cukup input URL CDN di tahap MVP.
2. `[TBD: Opsi Acak Soal]` Apakah urutan butir soal dalam paket ujian perlu diacak per peserta (*randomized sequence snapshot*) atau mempertahankan urutan terstruktur TWK-TIU-TKP.
