# User Stories — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint B)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

Dokumen ini menjabarkan seluruh skenario kebutuhan pengguna (*User Stories*) dengan kriteria penerimaan terukur (*Given / When / Then*) yang diturunkan langsung dari [prd.md](file:///e:/CPNS/prd.md).

---

## 1. Modul Autentikasi & Otorisasi (FR-AUTH)

### US-AUTH-001: Pendaftaran Akun Peserta Baru
* **Sebagai**: Calon peserta CPNS.
* **Saya ingin**: Mendaftar akun dengan nama, email, dan password.
* **Agar**: Saya memiliki akun mandiri untuk menyimpan riwayat latihan dan memantau kemajuan skor.
* **Kriteria Penerimaan**:
  * **Given**: Pengguna berada di halaman `/register`.
  * **When**: Pengguna mengisi nama lengkap, email valid yang belum terdaftar, dan password minimal 8 karakter lalu menekan tombol "Daftar Akun".
  * **Then**: Akun baru dibuat dengan role `PARTICIPANT`, password di-hash secara aman, pengguna diarahkan ke login/dashboard, dan sesi aman dimulai.
  * **Edge Case**: Jika email sudah digunakan, sistem menampilkan pesan peringatan deskriptif tanpa membocorkan detail internal. Form tidak mengizinkan role assignment manual dari payload browser.

### US-AUTH-002: Autentikasi Masuk & Pengamanan Sesi
* **Sebagai**: Peserta atau Administrator yang telah terdaftar.
* **Saya ingin**: Masuk ke sistem menggunakan email dan password.
* **Agar**: Saya dapat mengakses dashboard sesuai peran yang saya miliki.
* **Kriteria Penerimaan**:
  * **Given**: Pengguna membuka halaman `/login` atau `/admin/login`.
  * **When**: Memasukkan kredensial yang valid dan menekan tombol "Masuk".
  * **Then**: Sistem memvalidasi kredensial, membuat sesi terotentikasi via HTTP-Only Secure Cookie, dan mengarahkan `PARTICIPANT` ke `/dashboard` atau `ADMIN` ke `/admin`.
  * **Edge Case**: Percobaan masuk berulang dengan sandi salah dikenai rate-limiting untuk mencegah brute-force.

### US-AUTH-003: Proteksi Hak Akses (RBAC)
* **Sebagai**: Sistem Keamanan Platform.
* **Saya ingin**: Membatasi akses rute dan aksi API berdasarkan role pengguna.
* **Agar**: Peserta tidak dapat melihat panel admin, data peserta lain, atau kunci jawaban ujian aktif.
* **Kriteria Penerimaan**:
  * **Given**: Pengguna dengan role `PARTICIPANT` mencoba mengakses URL `/admin` atau endpoint mutasi admin.
  * **When**: Request diterima oleh Next.js Server Components / Middleware.
  * **Then**: Server langsung menolak request dengan status HTTP 403 Forbidden atau mengalihkan ke `/dashboard` tanpa merender komponen admin.

---

## 2. Antarmuka Peserta — Sidebar-Only Shell (FR-SHELL)

### US-SHELL-001: Navigasi Bebas Distraksi Tanpa Top Header
* **Sebagai**: Peserta yang sedang belajar di portal `/dashboard`.
* **Saya ingin**: Menggunakan layout berbasis sidebar vertikal tanpa gangguan navbar atas.
* **Agar**: Ruang layar fokus maksimal pada konten belajar, grafik analitik, dan lembar simulasi.
* **Kriteria Penerimaan**:
  * **Given**: Peserta membuka area dashboard di layar desktop.
  * **When**: Halaman dimuat.
  * **Then**: Tidak ada navbar horizontal di bagian atas layar. Seluruh navigasi rute (Dashboard, Ujian, Riwayat, Materi, Profil) dan aksi akun (Profil, Keluar) berada di bilah samping vertikal kiri.
  * **And**: Pengguna dapat menciutkan sidebar ke mode icon-only dengan tooltip label, dan preferensi status sidebar tersimpan di browser storage.

### US-SHELL-002: Adaptasi Drawer Mobile
* **Sebagai**: Peserta yang mengakses via ponsel pintar / tablet.
* **Saya ingin**: Membuka navigasi melalui slide-out drawer yang ramah sentuh.
* **Agar**: Halaman tetap lapang dan mudah dioperasikan dengan satu tangan.
* **Kriteria Penerimaan**:
  * **Given**: Tampilan berada pada viewport mobile (< 768px).
  * **When**: Peserta menekan tombol hamburger menu mengambang atau ikon menu.
  * **Then**: Sidebar bergeser keluar dari sisi kiri dengan backdrop gelap (overlay), dan menutup otomatis saat item rute ditekan atau overlay disentuh.

---

## 3. Landing Page Publik (FR-LANDING)

### US-LANDING-001: Eksplorasi Nilai Tambah Platform
* **Sebagai**: Pengunjung publik.
* **Saya ingin**: Memahami cakupan materi SKD (TWK, TIU, TKP) dan keunggulan simulasi CAT sebelum mendaftar.
* **Agar**: Saya yakin bahwa platform ini sesuai dengan standar ujian resmi BKN.
* **Kriteria Penerimaan**:
  * **Given**: Pengunjung membuka URL `/`.
  * **When**: Halaman dibuka.
  * **Then**: Tersaji Hero Section dengan CTA "Mulai Latihan", grid penjelasan 3 kategori kompetensi, alur kerja simulasi, dan FAQ accordion.
  * **And**: Tidak ada klaim palsu jaminan kelulusan CPNS atau angka statistik rekayasa.

---

## 4. Dashboard Peserta & Analitik (FR-DASH)

### US-DASH-001: Ringkasan Metrik Kinerja Nyata
* **Sebagai**: Peserta ujian.
* **Saya ingin**: Melihat metrik statistik latihan saya (total ujian dikerjakan, skor tertinggi, skor terkini, estimasi jam belajar).
* **Agar**: Saya dapat mengukur kesiapan diri secara objektif dari waktu ke waktu.
* **Kriteria Penerimaan**:
  * **Given**: Peserta membuka `/dashboard`.
  * **When**: Data dimuat dari basis data PostgreSQL.
  * **Then**: Ditampilkan kartu ringkasan berbasis data riwayat asli peserta.
  * **Edge Case**: Peserta baru dengan nol riwayat ujian melihat tampilan *Empty State* edukatif yang memotivasi untuk mengambil ujian perdana dengan tombol aksi primer yang jelas.

### US-DASH-002: Visualisasi Tren Nilai vs Passing Grade
* **Sebagai**: Peserta ujian.
* **Saya ingin**: Melihat grafik riwayat skor per kategori (TWK, TIU, TKP) terhadap garis ambang batas kelulusan.
* **Agar**: Saya mengetahui kategori mana yang masih berada di bawah target kelulusan.
* **Kriteria Penerimaan**:
  * **Given**: Peserta memiliki riwayat 2 kali ujian atau lebih.
  * **When**: Membuka `/dashboard`.
  * **Then**: Komponen Recharts menampilkan diagram garis/batang yang membandingkan capaian nilai terhadap standar passing grade resmi.

---

## 5. Engine Ujian Simulasi CAT (FR-EXAM)

### US-EXAM-001: Memulai Ujian dengan Timer Terkendali Server
* **Sebagai**: Peserta yang siap berlatih.
* **Saya ingin**: Memulai paket ujian SKD 110 soal berdurasi 100 menit.
* **Agar**: Saya merasakan pengalaman batas waktu layaknya CAT CPNS sungguhan.
* **Kriteria Penerimaan**:
  * **Given**: Peserta membuka halaman instruksi ujian `/dashboard/ujian/[examId]`.
  * **When**: Menekan tombol "Mulai Ujian".
  * **Then**: Server membuat record `ExamAttempt`, menetapkan timestamp `startedAt` dan `expiresAt` mutlak, dan mengarahkan peserta ke ruang ujian `/dashboard/ujian/[examId]/kerjakan`.
  * **And**: Jawaban kunci, bobot nilai opsi TKP, dan pembahasan **TIDAK DIKIRIMKAN** ke payload browser.

### US-EXAM-002: Navigasi Soal, Status Ragu-Ragu, dan Autosave Progresif
* **Sebagai**: Peserta yang sedang mengerjakan soal.
* **Saya ingin**: Melompat ke nomor soal mana pun, menandai status ragu-ragu, dan jawaban saya otomatis tersimpan.
* **Agar**: Saya tidak kehilangan jawaban saat koneksi bermasalah atau listrik/perangkat mendadak mati.
* **Kriteria Penerimaan**:
  * **Given**: Peserta berada di nomor soal aktif.
  * **When**: Memilih opsi jawaban (A–E) atau mengklik toggle "Ragu-ragu".
  * **Then**: Lembar jawaban mengirim mutasi asinkron ke server, tersimpan ke PostgreSQL dalam waktu < 300 ms, dan indikator nomor soal di peta navigasi berubah warna/status secara seketika.
  * **Edge Case**: Jika koneksi internet terputus, antarmuka memberi peringatan visual bahwa jawaban sedang di-cache lokal dan akan disinkronkan ulang saat koneksi pulih.

### US-EXAM-003: Finalisasi Idempoten & Penutupan Otomatis Saat Waktu Habis
* **Sebagai**: Peserta yang selesai mengerjakan ujian.
* **Saya ingin**: Mengumpulkan lembar jawaban saya secara resmi dengan konfirmasi aman.
* **Agar**: Skor saya dihitung secara tepat dan tidak dapat diubah lagi.
* **Kriteria Penerimaan**:
  * **Given**: Peserta menekan tombol "Selesaikan Ujian".
  * **When**: Mengonfirmasi dialog peringatan ringkasan (jumlah terjawab vs belum dijawab).
  * **Then**: Server memfinalisasi attempt dalam transaksi atomik, menghitung skor total & kategori, menyetel `isCompleted = true`, dan mengarahkan ke halaman hasil ujian.
  * **Edge Case**: Jika waktu 100 menit habis, timer client langsung memicu auto-submit. Jika jam lokal browser dimajukan/dimundurkan secara curang, server menolak submission yang melebihi batas toleransi `expiresAt`.

---

## 6. Mesin Penilaian & Ambang Batas (FR-SCORE)

### US-SCORE-001: Penilaian Objektif TWK/TIU & Pembobotan Bertingkat TKP
* **Sebagai**: Sistem Penilai Ujian.
* **Saya ingin**: Menerapkan aturan hitung yang tepat untuk masing-masing rumpun soal.
* **Agar**: Nilai akhir peserta mencerminkan standar perhitungan resmi CAT BKN.
* **Kriteria Penerimaan**:
  * **TWK & TIU**: Jawaban benar = +5, jawaban salah = 0, tidak jawab = 0.
  * **TKP**: Opsi jawaban dinilai berjenjang dari 1 hingga 5 poin sesuai bobot opsi; tidak menjawab = 0.
  * **Ambang Batas**: Sistem membandingkan skor TWK, TIU, dan TKP terhadap konfigurasi passing grade paket ujian, lalu menetapkan status "LULUS PASSING GRADE" atau "BELUM LULUS".

---

## 7. Collapsible Answer Review (FR-REVIEW)

### US-REVIEW-001: Halaman Hasil Awal Bebas Spoiler Kunci Jawaban
* **Sebagai**: Peserta yang baru saja menyelesaikan ujian.
* **Saya ingin**: Melihat total nilai dan status kelulusan tanpa langsung melihat kunci jawaban soal.
* **Agar**: Saya dapat menganalisis kelemahan saya terlebih dahulu tanpa langsung melihat bocoran pembahasan.
* **Kriteria Penerimaan**:
  * **Given**: Peserta membuka halaman hasil ujian `/dashboard/hasil/[attemptId]`.
  * **When**: Halaman pertama kali dimuat.
  * **Then**: Tersaji skor total, rincian skor TWK, TIU, TKP, dan passing grade status.
  * **And**: Seluruh kartu daftar soal berada dalam status **COLLAPSED (Tertutup Rapat)** secara default. Tidak ada kunci jawaban atau pembahasan yang terlihat.

### US-REVIEW-002: Buka-Tutup Pembahasan Per Soal & Filter Kategori
* **Sebagai**: Peserta yang ingin mengkaji soal tertentu.
* **Saya ingin**: Membuka pembahasan pada butir soal yang saya pilih secara sengaja.
* **Agar**: Saya memahami letak kesalahan atau logika soal dengan jelas.
* **Kriteria Penerimaan**:
  * **Given**: Kartu soal tertutup menampilkan `[No. Soal] [Kategori] [Status: Benar / Salah / Kosong] [Tombol: Buka Pembahasan]`.
  * **When**: Peserta mengklik "Buka Pembahasan".
  * **Then**: Kartu terbuka secara mulus menampilkan: teks soal, jawaban yang dipilih, kunci jawaban benar (atau bobot poin TKP), serta teks pembahasan mendalam.
  * **When**: Peserta mengklik "Tutup Pembahasan", detail tersebut tersembunyi kembali.
  * **And**: Tersedia tombol "Buka Semua", "Tutup Semua", serta filter tab: "Semua", "Salah Saja", "Benar Saja", "Tidak Dijawab", dan kategori ("TWK", "TIU", "TKP").

---

## 8. Pusat Materi Belajar (FR-LEARN)

### US-LEARN-001: Membaca Materi Terstruktur TWK, TIU, TKP
* **Sebagai**: Peserta yang ingin memperdalam teori.
* **Saya ingin**: Membaca modul materi yang tersusun rapi berdasarkan topik dan kategori.
* **Agar**: Pemahaman materi dasar saya meningkat sebelum mencoba simulasi ujian berikutnya.
* **Kriteria Penerimaan**:
  * **Given**: Peserta membuka `/dashboard/materi`.
  * **When**: Memilih salah satu rumpun materi (contoh: TIU - Silogisme & Logika Posisi).
  * **Then**: Menampilkan artikel terstruktur dengan tipografi nyaman, rumus/trik pengerjaan, dan contoh soal ilustratif.
  * **And**: Status baca modul tersimpan di basis data untuk menghitung progres belajar peserta.

---

## 9. Panel Administrasi Terpisah (FR-ADMIN)

### US-ADMIN-001: Pengelolaan Bank Soal Lengkap & Dukungan Gambar
* **Sebagai**: Administrator platform.
* **Saya ingin**: Menambah, mengedit, dan mengarsipkan butir soal TWK, TIU, dan TKP, termasuk memasukkan tautan gambar soal.
* **Agar**: Bank soal selalu mutakhir, memiliki variasi tipe soal figural/grafik, dan memiliki kunci/bobot yang akurat.
* **Kriteria Penerimaan**:
  * **Given**: Admin berada di `/admin/soal/tambah` atau `/admin/soal/[id]`.
  * **When**: Mengisi teks soal, kategori, opsi A–E, bobot poin (khusus TKP 1-5), kunci benar (TWK/TIU), teks pembahasan, dan field opsional `imageUrl`.
  * **Then**: Sistem memvalidasi input via Zod, menampilkan pratinjau gambar jika URL diisi, dan menyimpan data secara bertipe ke basis data PostgreSQL.

### US-ADMIN-002: Manajemen Paket Ujian & Konfigurasi Passing Grade
* **Sebagai**: Administrator platform.
* **Saya ingin**: Membuat paket simulasi SKD dengan memilih kumpulan butir soal dan menentukan ambang batas kelulusan.
* **Agar**: Peserta dapat mengerjakan simulasi yang terstruktur dan terstandarisasi.
* **Kriteria Penerimaan**:
  * **Given**: Admin berada di `/admin/paket-ujian`.
  * **When**: Mengatur judul, durasi (default 100 menit), passing grade (TWK, TIU, TKP), memilih 110 butir soal, dan mengubah status ke `PUBLISHED`.
  * **Then**: Paket ujian tersedia untuk dikerjakan oleh seluruh peserta di portal dashboard.
  * **And**: Jika admin kelak mengubah butir soal di bank soal, riwayat ujian peserta yang sudah selesai di masa lalu tetap mengacu pada snapshot nilai yang tersimpan sebelumnya (*historical immutability*).

### US-ADMIN-003: Audit Log & Manajemen Status Pengguna
* **Sebagai**: Administrator sistem.
* **Saya ingin**: Memantau aktivitas penting (perubahan role, edit paket ujian, suspend akun) dan mengelola akun peserta.
* **Agar**: Operasional platform tetap aman, transparan, dan terlacak.
* **Kriteria Penerimaan**:
  * **Given**: Admin melakukan tindakan sensitif (misal: menonaktifkan akun peserta bermasalah).
  * **When**: Aksi dieksekusi.
  * **Then**: Sistem mencatat entitas, pelaku admin, timestamp, dan deskripsi tindakan ke dalam tabel `AdminAuditLog` tanpa mencatat data rahasia/password.
