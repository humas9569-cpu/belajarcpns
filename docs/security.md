# Security & Threat Model — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Security & Infrastructure Team

Dokumen ini mendokumentasikan model ancaman keamanan (*Threat Model*), mekanisme pertahanan berlapis (*Defense-in-Depth*), dan protokol penanganan insiden.

---

## 1. Analisis Model Ancaman & Mitigasi (Threat Matrix)

| ID Ancaman | Skenario Serangan | Dampak | Mekanisme Pertahanan (Mitigasi) |
|---|---|:---:|---|
| **THREAT-01 (Bocoran Kunci)** | Peserta menginspeksi payload jaringan atau kode sumber browser untuk mencari kunci jawaban saat ujian aktif. | Kritis | **Zero-Leak Data Projection**: Server tidak pernah meng-query atau mengembalikan field `isCorrect`, `scoreWeight`, dan `explanation` ke JSON payload klien selama `isCompleted == false`. |
| **THREAT-02 (Manipulasi Waktu)** | Peserta memundurkan jam lokal komputer untuk memperpanjang waktu pengerjaan 100 menit. | Tinggi | **Server-Authoritative Clock**: Waktu `expiresAt` dihitung dan diverifikasi di server. Setiap permintaan simpan jawaban dan submit divalidasi terhadap waktu server PostgreSQL. |
| **THREAT-03 (IDOR Hasil Ujian)** | Peserta menebak atau mengubah ID attempt orang lain di URL `/dashboard/hasil/[id]`. | Tinggi | **Strict Ownership Filter**: Server components dan API mewajibkan filter `userId == session.user.id` kecuali sesi aktif terverifikasi memiliki role `ADMIN`. |
| **THREAT-04 (Eskalasi Role)** | Pendaftar mengirimkan payload manual `role: "ADMIN"` pada saat registrasi publik. | Kritis | **Zod Schema Isolation**: Skema registrasi Zod mengabaikan dan menolak atribut `role`. Akun pendaftaran publik dipaksa bernilai default `PARTICIPANT` pada layer ORM. |
| **THREAT-05 (Double Submit Race)** | Peserta mengklik tombol selesai berulang kali secara cepat untuk memicu duplikasi skor. | Sedang | **Idempotent DB Transaction**: Transaksi Prisma memeriksa apakah `isCompleted == true`; jika ya, proses kedua langsung dihentikan tanpa menghitung ulang skor. |
| **THREAT-06 (Brute Force Login)** | Penyerang mencoba ribuan kata sandi pada akun admin atau peserta. | Tinggi | **Rate Limiting & Slow Hashing**: Menggunakan Bcrypt/Argon2 dengan work factor terstandar dan membatasi percobaan masuk maksimal 5 kali per 15 menit per IP/email. |

---

## 2. Praktik Penanganan Rahasia & Kredensial

* Kredensial koneksi Neon PostgreSQL (`DATABASE_URL`) disimpan secara eksklusif di environment variables serverless Vercel dan `.env` lokal, tidak pernah di-commit ke repositori git.
* Sesi login dikelola melalui cookie terenkripsi dengan atribut `HttpOnly`, `SameSite=Lax`, dan `Secure` (pada HTTPS).
* Tidak ada kunci enkripsi atau API key yang di-hardcode ke dalam kode sumber aplikasi.
