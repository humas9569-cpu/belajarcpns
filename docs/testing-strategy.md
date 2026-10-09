# Testing Strategy & Quality Assurance — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS QA & Engineering Team

Dokumen ini mendefinisikan strategi piramida pengujian, skenario uji kritis, serta kriteria penerimaan pengujian otomatis.

---

## 1. Piramida Pengujian (Test Pyramid)

```
        / \
       /   \     E2E Tests (Playwright) — Alur Kritis Peserta & Admin
      /-----\
     /       \   Integration Tests — Auth, Autosave, Zero-Leak Review, DB
    /---------\
   /           \ Unit Tests (Vitest) — Scoring Engine, Passing Grade, Zod
  /-------------\
```

---

## 2. Cakupan Skenario Pengujian Kritis

### 2.1. Unit Testing (Pengujian Logika Bisnis & Mesin Nilai)
* **TEST-UNIT-01 (Scoring TWK & TIU)**:
  * Memverifikasi jawaban benar mendapatkan skor +5 dan salah/kosong mendapatkan skor 0.
* **TEST-UNIT-02 (Scoring Berbobot TKP)**:
  * Memverifikasi kalkulasi opsi TKP mengambil bobot nilai 1 sampai 5 poin sesuai opsi yang dipilih.
* **TEST-UNIT-03 (Evaluasi Passing Grade)**:
  * Memverifikasi bahwa peserta hanya dinyatakan `isPassed = true` jika TWK >= 65, TIU >= 80, dan TKP >= 166 secara simultan. Jika salah satu di bawah ambang, hasil wajib bernilai `false`.
* **TEST-UNIT-04 (Validasi Skema Zod)**:
  * Memastikan payload registrasi dengan format email salah atau password kurang dari 8 karakter ditolak dengan pesan error yang tepat.

### 2.2. Integration Testing (Pengujian Integrasi Server & Basis Data)
* **TEST-INT-01 (Verifikasi Batas Zero-Leak)**:
  * Memanggil endpoint `GET /api/exam/[attemptId]/questions` saat `isCompleted == false` dan memverifikasi bahwa respons JSON **TIDAK MEMILIKI** properti `isCorrect`, `scoreWeight`, maupun `explanation`.
* **TEST-INT-02 (Autosave Idempoten)**:
  * Memanggil endpoint penyimpanan jawaban dengan payload yang sama sebanyak 3 kali berturut-turut, dan memverifikasi bahwa record di basis data tetap berjumlah 1 tanpa duplikasi.
* **TEST-INT-03 (Batas Waktu Kedaluwarsa Ujian)**:
  * Mengirim jawaban pada attempt yang telah melewati `expiresAt`, memverifikasi bahwa server menolak pembaruan data dan memicu auto-finalisasi.
* **TEST-INT-04 (Proteksi IDOR)**:
  * Mencoba membaca hasil ujian pengguna A menggunakan sesi login pengguna B, memverifikasi respons HTTP 404/403.

### 2.3. End-to-End Testing (Playwright Browser Automation)
* **TEST-E2E-01 (Alur Peserta Lengkap)**:
  1. Pengunjung membuka landing page dan menekan "Mulai Latihan".
  2. Mendaftar akun baru dan diarahkan ke Dashboard dengan layout **Sidebar-Only**.
  3. Memilih paket simulasi SKD dan mengonfirmasi "Mulai Ujian".
  4. Mengerjakan soal, berpindah nomor soal, menandai ragu-ragu, dan memverifikasi autosave tersimpan.
  5. Menekan "Selesaikan Ujian" dan mengonfirmasi dialog.
  6. Menginspeksi halaman hasil: memastikan kartu pembahasan dalam keadaan **COLLAPSED (Tertutup)** secara default.
  7. Mengklik "Lihat Pembahasan" pada salah satu soal, memastikan penjelasan terbuka, lalu mengklik "Tutup Pembahasan" dan memastikan penjelasan tertutup kembali.
* **TEST-E2E-02 (Alur Isolasi Admin)**:
  1. Login sebagai admin di `/admin/login`.
  2. Menambah butir soal baru dengan bobot opsi dan URL gambar figural.
  3. Memastikan butir soal tersimpan dan muncul di daftar bank soal admin.
  4. Memastikan sesi peserta biasa tidak dapat membuka URL `/admin/*`.
