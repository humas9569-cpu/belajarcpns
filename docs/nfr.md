# Non-Functional Requirements (NFR) — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint B)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

Dokumen ini mendefinisikan standar kebutuhan non-fungsional terukur, model ancaman keamanan (*threat model*), dan panduan kualitas teknis untuk platform simulasi CPNS SKD.

---

## 1. Kinerja & Core Web Vitals (NFR-PERF)

| Parameter | Target Terukur | Metode Pengujian & Mitigasi |
|---|---|---|
| **Largest Contentful Paint (LCP)** | < 2.0 detik (Desktop & 4G Mobile) | Server-Side Rendering (SSR) via Next.js App Router, optimasi font Geist/Inter via `next/font`, kompresi aset. |
| **Interaction to Next Paint (INP)** | < 200 ms | Komponen interaktif ringan, hindari blocking JavaScript pada navigasi soal dan toggle opsi jawaban. |
| **Cumulative Layout Shift (CLS)** | < 0.05 | Alokasi dimensi pasti pada kartu review, grafik Recharts ber-skeleton, dan navigator soal. |
| **Latensi Autosave Jawaban** | < 300 ms (p95) | Kueri mutasi teroptimasi ke Prisma dengan upsert/update bertipe pada tabel `AttemptAnswer`. |
| **Bundle Size Client** | < 180 kB first-load JS | Manfaatkan Server Components secara maksimal; Client Components hanya diisolasi pada form interaktif, sidebar toggle, lembar soal aktif, dan dialog modal. |

---

## 2. Keamanan & Threat Modeling (NFR-SEC)

### 2.1. Perlindungan Kunci Jawaban (Zero-Leak Boundary)
* **Ancaman**: Peserta menginspeksi Network Tab, React DevTools, atau data HTML ter-serialize (`__NEXT_DATA__` / RSC Payload) untuk melihat kunci jawaban sebelum ujian selesai.
* **Mitigasi Mutlak**:
  * Selama `ExamAttempt.isCompleted == false`, endpoint API dan Server Components **DILARANG MERENDER/MENGIRIMKAN** field `isCorrect`, `correctAnswer`, `scoreWeight` (pada opsi TKP), dan `explanation`.
  * Data jawaban dan pembahasan hanya di-query dan dikirimkan oleh server **SETELAH** attempt berstatus `isCompleted == true` dan diverifikasi bahwa user yang meminta adalah pemilik sah attempt tersebut (*Ownership Verification*).

### 2.2. Proteksi Otorisasi & Manipulasi Objek (IDOR Prevention)
* **Ancaman**: Peserta mencoba mengakses hasil ujian milik orang lain dengan mengganti `attemptId` di URL `/dashboard/hasil/[attemptId]`.
* **Mitigasi**:
  * Setiap kueri pencarian attempt pada level server wajib menyertakan filter `userId: session.user.id` (kecuali user memiliki role `ADMIN`).
  * Jika attempt bukan milik user bersangkutan, server merespons dengan HTTP 404 (Not Found) untuk mencegah user enumeration.

### 2.3. Autentikasi & Penyimpanan Kredensial
* Password pengguna di-hash menggunakan algoritma modern standar industri (Bcrypt dengan salt cost minimal 12 atau Argon2id).
* Kuki sesi disetel dengan atribut `HttpOnly; Secure; SameSite=Lax; Path=/`.
* Endpoint login dan registrasi dilindungi oleh validasi skema Zod dan pembatasan laju (*rate limiting*) untuk meredam serangan brute-force.

### 2.4. Pencegahan Manipulasi Waktu Ujian (Anti-Time Cheating)
* **Ancaman**: Peserta memanipulasi jam lokal sistem operasi untuk memperpanjang waktu pengerjaan.
* **Mitigasi**:
  * Batas waktu akhir pengerjaan (`expiresAt`) dihitung dan disimpan di basis data saat ujian dimulai.
  * Setiap penerimaan mutasi jawaban dan pengumpulan final diverifikasi terhadap `now() <= expiresAt + gracePeriod` (toleransi keterlambatan jaringan maksimal 15 detik).
  * Pengumpulan yang melebihi batas waktu ditolak atau otomatis difinalisasi berdasarkan status jawaban terakhir.

---

## 3. Aksesibilitas & Navigasi Keyboard (NFR-A11Y)

* **Standar**: Patuh terhadap pedoman **WCAG 2.1 Level AA**.
* **Kontras Warna**: Rasio kontras teks terhadap latar belakang minimal 4.5:1 untuk teks normal dan 3.0:1 untuk teks tebal/besar serta elemen UI interaktif.
* **Dukungan Navigasi Penuh Keyboard**:
  * Peserta dapat memilih opsi jawaban A, B, C, D, E menggunakan tombol angka 1–5 atau panah keyboard.
  * Navigasi soal selanjutnya / sebelumnya dapat dioperasikan via keyboard shortcut.
  * Kartu review pembahasan (collapsible cards) dapat dibuka-tutup menggunakan tombol `Enter` atau `Spasi`.
* **Fokus Terlihat (Visible Focus Indicator)**: Seluruh tombol, tautan, dan input formulir memiliki outline ring fokus yang jelas saat menerima fokus keyboard.
* **Reduced Motion**: Menghormati pengaturan pengguna `@media (prefers-reduced-motion: reduce)` dengan mematikan animasi dekoratif Framer Motion.

---

## 4. Keandalan & Efisiensi Free-Tier (NFR-REL)

* **Arsitektur Koneksi Serverless**:
  * Menggunakan Neon Connection Pooling bawaan (PgBouncer) pada URL koneksi Prisma untuk mencegah *Connection Exhaustion* saat terjadi lonjakan fungsi serverless di Vercel.
  * Model penulisan jawaban menggunakan transaksi idempoten (`upsert`) sehingga pengiriman ganda akibat koneksi tidak stabil tidak menghasilkan duplikasi record jawaban.
* **Offline Resilience**:
  * Lembar ujian mendeteksi putusnya sambungan internet (`window.addEventListener('offline')`).
  * Jika offline, jawaban tetap dicatat di browser storage sementara dan otomatis disinkronisasikan ke server begitu sambungan pulih.
  * Indikator status penyimpanan ("Tersimpan", "Menyimpan...", "Koneksi Terputus") ditampilkan secara jelas di antarmuka ujian.

---

## 5. Standar Lokalisasi (NFR-I18N)

* **Bahasa**: Seluruh teks antarmuka, pesan validasi, dan label menggunakan Bahasa Indonesia baku yang lugas dan profesional.
* **Format Waktu**: Format tanggal menggunakan locale `id-ID` (contoh: "9 Oktober 2026, 14.30 WIB").
* **Format Nilai & Angka**: Menggunakan pemisah desimal koma dan pemisah ribuan titik sesuai kaidah Indonesia (contoh: "Skor: 485", "Akurasi: 88,5%").

---

## 6. Standar UI Anti-Slop (NFR-SLOP)

Platform wajib mematuhi standar desain ketat untuk menghindari karakteristik visual generic AI:
1. **Hierarki Tombol (CTA)**: Maksimal 1 tombol `primary` per halaman/section. Gunakan pasangan 1 primary + 1 secondary (outline/ghost), tidak lebih.
2. **Tanpa Eyebrow Klise Berulang**: Tidak mengulang pola *eyebrow uppercase* + *h2 besar* + *paragraf deskriptif* di lebih dari 2 section berturut-turut. Pada halaman aplikasi internal/dashboard: langsung gunakan judul kontekstual tanpa eyebrow dekoratif.
3. **Tanpa Card Filler Kosong**: Dilarang meletakkan kartu hiasan semata-mata demi simetri grid. Jika ada 3 metrik, gunakan grid 3 kolom (`grid-cols-3`).
4. **Konsistensi Label Bahasa**: Tidak boleh dwibahasa dalam satu label (contoh dilarang: "Keluar (Logout)" -> gunakan "Keluar"). Tombol aksi menggunakan kata kerja aktif dan jelas ("Mulai Ujian", "Simpan Jawaban", "Selesaikan Ujian").
5. **Layout Shell Peserta Khusus**: Dashboard peserta wajib berformat **Sidebar-Only**, tanpa ada top navbar/header konvensional.
