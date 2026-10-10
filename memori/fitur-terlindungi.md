# Daftar Fitur Terlindungi (Protected Features Registry)

* **Status**: Aktif & Diawasi Ketat
* **Diperbarui**: 2026-10-10

Dokumen ini mencatat fitur-fitur kritis yang memiliki perlindungan khusus terhadap regresi kode atau modifikasi sepihak oleh agen AI.

---

## 🔒 Tingkat 1: TERKUNCI (Immutable — Dilarang Diubah Tanpa Izin Eksplisit)

Perubahan pada fitur di bawah ini **DILARANG KERAS** kecuali atas instruksi eksplisit dan persetujuan langsung dari pengguna:

### 1. Zero-Leak Answer Engine
* **Kode Sumber**: [`src/app/api/exam/[attemptId]/questions/route.ts`](file:///e:/CPNS/src/app/api/exam/[attemptId]/questions/route.ts)
* **Klausul Terkait**: [KS-001](file:///e:/CPNS/memori/kesepakatan.md)
* **Alasan Perlindungan**: Kebocoran field `isCorrect`, `scoreWeight`, atau `explanation` di response API ujian aktif merusak integritas seluruh platform ujian simulasi.
* **Uji Penjaga**:
  ```bash
  npm test tests/integration/zero-leak.test.ts
  ```

### 2. Participant Shell Layout (Sidebar-Only)
* **Kode Sumber**:
  * [`src/app/(participant)/dashboard/layout.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/layout.tsx)
  * [`src/components/layout/participant-shell.tsx`](file:///e:/CPNS/src/components/layout/participant-shell.tsx)
* **Klausul Terkait**: [KS-002](file:///e:/CPNS/memori/kesepakatan.md)
* **Alasan Perlindungan**: Desain baku yang disepakati pengguna mewajibkan navigasi bersih tanpa top header/navbar pada area peserta.
* **Uji Penjaga**: Playwright visual screenshot test.

### 3. Logika Penilaian Bertingkat TKP (Skala 1–5 Poin)
* **Kode Sumber**: [`src/lib/scoring.ts`](file:///e:/CPNS/src/lib/scoring.ts)
* **Klausul Terkait**: [KS-003](file:///e:/CPNS/memori/kesepakatan.md)
* **Alasan Perlindungan**: Mengubah TKP menjadi penilaian biner benar/salah akan melanggar regulasi resmi KepmenPAN-RB dan merusak kalkulasi passing grade (166).
* **Uji Penjaga**:
  ```bash
  npm test tests/unit/scoring.test.ts
  ```

### 4. Kartu Pembahasan Soal Default Collapsed
* **Kode Sumber**: [`src/components/review/collapsible-question-card.tsx`](file:///e:/CPNS/src/components/review/collapsible-question-card.tsx)
* **Klausul Terkait**: [KS-004](file:///e:/CPNS/memori/kesepakatan.md)
* **Alasan Perlindungan**: Mengakomodasi performa render 110 butir soal agar browser tidak lag saat pertama kali membuka halaman hasil evaluasi.
* **Uji Penjaga**: Review card component state test.

---

## 🛡️ Tingkat 2: JAGA (Guarded — Wajib Menjaga Kompatibilitas & Kinerja)

Fitur berikut boleh dikembangkan lebih lanjut, namun perilakunya wajib dipertahankan agar tidak mengalami penurunan kualitas (*degradation*):

### 1. Deduplikasi Sesi dengan `React.cache()`
* **Kode Sumber**: [`src/lib/auth.ts`](file:///e:/CPNS/src/lib/auth.ts)
* **Klausul Terkait**: [KS-008](file:///e:/CPNS/memori/kesepakatan.md)
* **Penjaga**: `export const getCurrentUser = cache(async () => ...);` wajib tetap dibungkus `cache()`.

### 2. Region Serverless Singapura (`sin1`)
* **Kode Sumber**: [`vercel.json`](file:///e:/CPNS/vercel.json)
* **Klausul Terkait**: [KS-007](file:///e:/CPNS/memori/kesepakatan.md)
* **Penjaga**: Berkas `vercel.json` dengan nilai `"regions": ["sin1"]` tidak boleh dihapus atau dipindahkan ke region lain.

### 3. MathRenderer KaTeX Support
* **Kode Sumber**: [`src/components/common/math-renderer.tsx`](file:///e:/CPNS/src/components/common/math-renderer.tsx)
* **Penjaga**: Rendering formula matematika dengan delimitasi `$$` dan `$` wajib tetap didukung untuk butir soal hitungan numerik TIU.

### 4. Instant Suspense Skeleton (`loading.tsx`)
* **Kode Sumber**:
  * [`src/app/(participant)/dashboard/loading.tsx`](file:///e:/CPNS/src/app/(participant)/dashboard/loading.tsx)
  * [`src/app/admin/loading.tsx`](file:///e:/CPNS/src/app/admin/loading.tsx)
* **Penjaga**: Next.js App Router wajib menyajikan UI transisi instan (<50ms) saat rute berpindah.
