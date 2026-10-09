# ADR-003: Strategi Autentikasi Sesi HTTP-Only Cookie dan RBAC Server-Side

* **Status**: Diterima
* **Tanggal**: 2026-10-09
* **Pengambil Keputusan**: Security & Backend Engineering Team

## Konteks & Masalah
Sistem simulasi CPNS memiliki dua profil peran yang berbeda tajam: `PARTICIPANT` (peserta yang hanya boleh melihat ujian dan hasilnya sendiri) dan `ADMIN` (pengelola bank soal, paket ujian, dan audit log). Sistem harus kebal terhadap modifikasi client-side role escalation dan pencurian token.

## Keputusan yang Diambil
1. Autentikasi berbasis kredensial (Email & Password ter-hash dengan Bcrypt/Argon2) yang divalidasi ke tabel `User` di PostgreSQL.
2. Identitas sesi disimpan di dalam **HTTP-Only, Secure, SameSite=Lax Cookie**, mencegah pembacaan token melalui script injection (XSS).
3. Verifikasi Role (`PARTICIPANT` vs `ADMIN`) diterapkan secara tegas pada setiap layer:
   * Next.js Middleware untuk rute proteksi `/dashboard` dan `/admin`.
   * Server Actions & Route Handlers melakukan kueri verifikasi sesi server sebelum mutasi dijalankan.
   * Kueri data riwayat ujian selalu memfilter `userId = session.user.id` (pencegahan IDOR).

## Konsekuensi
* **Positif**: Keamanan data peserta terjamin, kebal XSS token theft, tidak ada celah eskalasi peran dari browser.
* **Tantangan**: Inisialisasi admin pertama tidak boleh via form registrasi publik, melainkan melalui skrip CLI seed / environment bootstrap terproteksi.
