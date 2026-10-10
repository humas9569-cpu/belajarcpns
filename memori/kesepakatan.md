# Register Kesepakatan & Batasan Arsitektur (Hard Constraints)

* **Status**: Mengikat Secara Permanen (Wajib Diikuti Seluruh Agen AI)
* **Diperbarui**: 2026-10-10

Dokumen ini mencatat seluruh keputusan arsitektural dan kesepakatan mutlak (*invariants*) proyek platform CAT CPNS SKD. Setiap klausul memiliki ID referensi tetap (`KS-XXX`).

---

### KS-001: Zero-Leak Answer Policy
* **Aturan**: Selama `ExamAttempt.isCompleted == false`, server dan endpoint API **DILARANG KERAS** menyertakan field `isCorrect`, `scoreWeight` (pada TKP), dan `explanation` pada kueri basis data atau respons JSON.
* **Tujuan**: Mencegah kecurangan peserta melalui Network Tab DevTools browser.
* **Penjaga**: [`tests/integration/zero-leak.test.ts`](file:///e:/CPNS/tests/integration/zero-leak.test.ts) dan query selector di [`src/app/api/exam/[attemptId]/questions/route.ts`](file:///e:/CPNS/src/app/api/exam/[attemptId]/questions/route.ts).

---

### KS-002: Participant Shell — Sidebar-Only (Tanpa Header Atas)
* **Aturan**: Area antarmuka peserta (`/dashboard/*`) **TIDAK BOLEH MEMILIKI TOP NAVBAR / HEADER ATAS**.
* **Tujuan**: Memaksimalkan area kerja vertikal peserta dan memberikan pengalaman cockpit simulasi yang fokus, di mana seluruh identitas dan navigasi terpusat pada sidebar vertikal.
* **Penjaga**: [`src/app/(participant)/dashboard/layout.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/layout.tsx) dan [`src/components/layout/participant-shell.tsx`](file:///e:/CPNS/src/components/layout/participant-shell.tsx).

---

### KS-003: Penilaian Berbobot TKP (Wajib Skala 1–5 Poin)
* **Aturan**: Butir soal TKP tidak boleh dinilai dengan biner 0 atau 5. Setiap opsi A–E memiliki bobot nilai integer berkisar dari **1 sampai 5 poin**.
* **Tujuan**: Kepatuhan terhadap Keputusan MenPAN-RB resmi mengenai mekanisme Computer Assisted Test BKN.
* **Penjaga**: [`src/lib/scoring.ts`](file:///e:/CPNS/src/lib/scoring.ts) dan [`tests/unit/scoring.test.ts`](file:///e:/CPNS/tests/unit/scoring.test.ts).

---

### KS-004: Collapsible Answer Review (Tertutup Default)
* **Aturan**: Pada halaman evaluasi hasil ujian (`/dashboard/hasil/[attemptId]`), seluruh kartu pembahasan butir soal wajib berstatus **COLLAPSED (TERTUTUP)** secara default saat pertama kali dimuat. Dilarang membuka seluruh kartu secara otomatis.
* **Tujuan**: Mencegah lonjakan render DOM berlebih (*performance hit*) pada 110 butir soal dan memberikan kendali pembacaan terarah kepada peserta.
* **Penjaga**: [`src/components/review/collapsible-question-card.tsx`](file:///e:/CPNS/src/components/review/collapsible-question-card.tsx).

---

### KS-005: Dukungan Gambar Soal (Figural TIU & Diagram TKP)
* **Aturan**: Entitas `Question` memiliki field `imageUrl: String?`. Soal figural/diagram didukung via tautan URL aman atau aset lokal `/public/assets/soal/`. Dilarang mengabaikan rendering gambar saat field ini terisi.
* **Tujuan**: Menjamin butir soal penalaran visual figural TIU tampil presisi tanpa kehilangan format.
* **Penjaga**: [`src/components/exam/question-viewer.tsx`](file:///e:/CPNS/src/components/exam/question-viewer.tsx).

---

### KS-006: Integritas Basis Data & Pooler PgBouncer
* **Aturan**: Basis data utama adalah Neon Serverless PostgreSQL. Seluruh koneksi aplikasi runtime wajib menggunakan pooled connection PgBouncer (`DATABASE_URL`). Perubahan skema prisma wajib melalui migrasi kompatibel.
* **Penjaga**: [`src/lib/prisma.ts`](file:///e:/CPNS/src/lib/prisma.ts) dan [`prisma/schema.prisma`](file:///e:/CPNS/prisma/schema.prisma).

---

### KS-007: Relokasi Region Komputasi Vercel ke Singapura (`sin1`)
* **Aturan**: Serverless Functions Vercel wajib dikonfigurasi di region `"regions": ["sin1"]` pada `vercel.json` untuk menjaga kedekatan geografis dengan basis data Neon AWS `ap-southeast-1`.
* **Tujuan**: Mengeliminasi latensi RTT jaringan antarbenua (~250ms) menjadi latensi lokal ~2–5ms.
* **Penjaga**: [`vercel.json`](file:///e:/CPNS/vercel.json).

---

### KS-008: Deduplikasi Kueri Sesi dengan `React.cache()`
* **Aturan**: Fungsi `getCurrentUser()` di `src/lib/auth.ts` wajib dibungkus dengan `React.cache()` agar pemanggilan paralel/sekuensial pada `layout.tsx` dan `page.tsx` tidak memicu multi-query ke basis data.
* **Penjaga**: [`src/lib/auth.ts`](file:///e:/CPNS/src/lib/auth.ts).

---

### KS-009: Strict Type-Safety & Zero-Lazy Placeholder
* **Aturan**: Dilarang menggunakan tipe `any`. Dilarang meninggalkan komentar malas seperti `// TODO: implement later` pada alur fungsional kritis.
* **Penjaga**: TypeScript strict compiler (`tsconfig.json`) dan Next.js production build check.

---

### KS-010: UI Anti-Slop Enforcement & Bahasa Baku
* **Aturan**:
  * Maksimal 1 tombol primary per view/section.
  * Dilarang menggunakan *card filler* kosong demi simetri grid semata.
  * Seluruh teks label dan antarmuka wajib Bahasa Indonesia baku tanpa percampuran dwibahasa dalam satu label.
* **Penjaga**: [design-system.md](file:///e:/CPNS/design-system.md) dan [AGENTS.md](file:///e:/CPNS/AGENTS.md).

---

### KS-011: Otoritas Tunggal Pengambil Keputusan (Sole Decision Authority)
* **Aturan**: Pengambil keputusan tunggal (*single point of truth & decision maker*) atas seluruh fitur produk, arsitektur sistem, dan tata kelola repositori adalah pengguna (**Lukman Adiansyah**).
* **Konsekuensi**: AI Assistant dilarang mengambil keputusan perombakan arsitektural mayor tanpa konfirmasi dan persetujuan langsung.
* **Sumber**: Wawancara Inisiasi Memori (Poin 7).

---

### KS-012: Portabilitas Basis Data & Kesiapan Migrasi VPS (DB Portability)
* **Aturan**: Walaupun saat ini final menggunakan Neon Serverless PostgreSQL (AWS Singapore `ap-southeast-1`) via PgBouncer dan Vercel region `sin1`, arsitektur basis data wajib menjaga kompatibilitas standar PostgreSQL murni.
* **Tujuan**: Memungkinkan migrasi mulus tanpa *vendor lock-in* jika di masa depan dialihkan ke database PostgreSQL mandiri pada infrastruktur VPS, cukup melalui pembaruan variabel lingkungan `DATABASE_URL` dan konfigurasi pooler.
* **Sumber**: Wawancara Inisiasi Memori (Poin 2).

---

### KS-013: Skalabilitas Parameter Kebijakan BKN (Adaptive Passing Grade & Policy Scalability)
* **Aturan**: Standar acuan saat ini mutlak mengikuti ketentuan MenPAN-RB BKN (TWK 65, TIU 80, TKP 166, 110 butir soal, 100 menit). Namun, seluruh batasan ambang batas ini wajib tersimpan secara dinamis per entitas paket (`ExamPackage`) dan engine scoring (`src/lib/scoring.ts`).
* **Tujuan**: Menjamin kesiapan platform (*future-proof & scalable*) apabila pada seleksi CPNS tahun 2027 atau masa mendatang pemerintah menerbitkan perubahan regulasi ambang batas, perubahan jumlah butir soal, atau penyesuaian durasi waktu pengerjaan.
* **Sumber**: Wawancara Inisiasi Memori (Poin 6).

