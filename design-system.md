# Design System & UI Specifications — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS UI/UX Design Team

Dokumen ini mendefinisikan sistem token desain, aturan tipografi, komponen interaktif, dan panduan estetika visual anti-slop untuk platform CPNS SKD.

---

## 1. Palet Warna & Token Desain (Design Tokens)

Platform menggunakan palet bernada profesional, berwibawa, dan menenangkan mata saat peserta berlatih intensif dalam waktu lama.

```css
:root {
  /* Brand Primary: Deep Navy / Indigo */
  --primary: 222 47% 11%;          /* #0F172A - Slate 900 */
  --primary-foreground: 210 40% 98%;

  /* Brand Secondary: Corporate Slate */
  --secondary: 215 16% 47%;        /* #64748B - Slate 500 */
  --secondary-foreground: 222 47% 11%;

  /* Accent: Energetic Emerald / Teal */
  --accent: 173 80% 40%;           /* #0D9488 - Teal 600 */
  --accent-foreground: 210 40% 98%;

  /* Status Colors */
  --success: 142 71% 45%;          /* Hijau Lulus / Jawaban Benar */
  --warning: 38 92% 50%;           /* Kuning Ambang Batas / Ragu-Ragu */
  --destructive: 0 84% 60%;        /* Merah Tidak Lulus / Jawaban Salah */

  /* Neutral Backgrounds & Cards */
  --background: 210 40% 98%;       /* #F8FAFC - Lembut, ramah di mata */
  --card: 0 0% 100%;               /* Putih murni dengan border halus */
  --card-foreground: 222 47% 11%;
  --border: 214 32% 91%;           /* Border tipis 1px border-slate-200 */
  --ring: 222 47% 11%;

  /* Radii */
  --radius-sm: 0.375rem;           /* 6px (Badge, Button mini) */
  --radius-md: 0.5rem;             /* 8px (Tombol utama, Input) */
  --radius-lg: 0.75rem;            /* 12px (Kartu soal, Widget) */
  --radius-xl: 1rem;               /* 16px (Panel dashboard, Modal) */
}
```

---

## 2. Tipografi & Hierarki Teks

* **Font Utama**: Geist Sans / Plus Jakarta Sans (melalui `next/font/google`).
* **Keterbacaan Soal Ujian**: Teks butir soal menggunakan ukuran `1.05rem` (16.8px) dengan `line-height: 1.65` agar nyaman dibaca pada rentang konsentrasi 100 menit.

---

## 3. Komponen Inti & Karakter Khusus

### 3.1. Participant Shell — Sidebar-Only (Tanpa Header Atas)
* **Desktop Expanded (260px)**:
  * Logo & nama platform di sudut kiri atas.
  * Navigasi grup menu dengan indikator rute aktif (*active pill* berwarna navy gelap dengan teks putih).
  * Bagian bawah memuat kartu mini nama peserta, role badge, dan tombol aksi "Keluar".
* **Desktop Compact (80px)**:
  * Hanya menampilkan ikon menu terpusat dengan tooltip radikal cepat (`delay: 100ms`).
* **Mobile Slide-Out Drawer**:
  * Tampil mulus melalui Motion spring transition saat tombol trigger ditekan di sudut kiri atas layar.

### 3.2. Ruang Ujian CAT Bebas Distraksi
* **Bilah Atas Terfokus**: Hanya menampilkan nomor soal aktif, rumpun kategori (TWK/TIU/TKP), countdown timer dengan aksen peringatan jika sisa waktu < 10 menit, dan tombol "Selesaikan Ujian".
* **Navigator Matriks Soal**: Grid 110 kotak soal bernomor:
  * Warna Abu-abu netral: Belum dijawab.
  * Warna Biru navy: Sudah dijawab.
  * Warna Amber/Kuning: Ditandai ragu-ragu (*marked for review*).
  * Border Aksen Tebal: Soal yang sedang aktif dibuka.

### 3.3. Kartu Pembahasan Tertutup (Collapsible Review Cards)
* **Status Tertutup (Default)**:
  * Baris ringkas: `[Nomor Soal] [Kategori Badge] [Status Badge: Benar (Hijau) / Salah (Merah) / Kosong (Abu)] [Tombol: Buka Pembahasan]`.
* **Status Terbuka**:
  * Menggunakan Motion accordion expand reveal.
  * Menampilkan teks soal lengkap, opsi yang dipilih vs kunci jawaban resmi, dan kotak pembahasan berlatar neutral-tinted card dengan kutipan referensi hukum/materi.

---

## 4. Penegakan Standar UI Anti-Slop (Anti-Slop Compliance)

1. **CTA Terukur**: Hanya 1 tombol primer per section. Tombol aksi ujian menggunakan verba spesifik: "Mulai Ujian", "Simpan Jawaban", "Buka Pembahasan", bukan kata generik "Submit" atau "OK".
2. **Tanpa Dekorasi Berlebihan**: Tidak menggunakan efek partikel, gradasi neon sembarangan, atau ikon sparkle pada fitur fungsional.
3. **Kartu Fungsional Murni**: Tidak membuat kartu kosong semata-mata untuk menjaga simetri layout grid.
