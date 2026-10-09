# ADR-004: Penerapan Layout Sidebar-Only Tanpa Top Header untuk Peserta

* **Status**: Diterima
* **Tanggal**: 2026-10-09
* **Pengambil Keputusan**: UI/UX & Product Design Team

## Konteks & Masalah
Kebutuhan utama produk (PRD Section 3.2 & Master Prompt Section 9) menyatakan bahwa area dashboard peserta (`/dashboard/*`) wajib terbebas dari navbar/header atas konvensional. Peserta membutuhkan ruang kerja yang fokus, lapang, dan berestetika dashboard modern.

## Keputusan yang Diambil
1. Menerapkan arsitektur layout **Sidebar-Only**:
   * Header horizontal bagian atas ditiadakan sepenuhnya di dalam area peserta.
   * Seluruh navigasi rute (Dashboard, Ujian, Riwayat, Materi, Profil), status rute aktif, serta aksi akun (profil mini & logout) ditempatkan terintegrasi di bilah vertikal (sidebar).
2. Mode Tampilan:
   * **Desktop**: Mendukung mode *Expanded* (lebar ~260px) dan *Compact Icon-Only* (lebar ~80px) dengan tooltip informatif saat cursor melayang. Status expand/collapse disimpan di `localStorage`.
   * **Mobile/Tablet**: Sidebar bersembunyi otomatis dan dapat dipanggil melalui tombol hamburger mengambang, memunculkan slide-out drawer ber-overlay gelap.

## Konsekuensi
* **Positif**: Area konten ujian dan analisis data menjadi maksimal, visual terlihat eksklusif dan bersih, mematuhi persyaratan anti-slop (tanpa redundansi navigasi).
* **Tantangan**: Penataan elemen profil dan notifikasi harus dipadukan secara ergonomis di bagian bawah sidebar vertikal.
