# API Specification & Endpoints — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Backend Team

Dokumen ini mendefinisikan kontrak antarmuka API, Server Actions, payload validasi Zod, dan format respons standar.

---

## 1. Standar Format Respons & Penanganan Kesalahan

Seluruh endpoint API mengembalikan format JSON standar:

```typescript
// Respons Berhasil
interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
}

// Respons Gagal (Format Konsisten)
interface ApiErrorResponse {
  success: false;
  error: {
    code: string;       // e.g. "UNAUTHORIZED", "EXAM_EXPIRED", "VALIDATION_ERROR"
    message: string;    // Pesan ramah pengguna berbahasa Indonesia
    details?: unknown;  // Rincian error validasi Zod jika ada
  };
}
```

---

## 2. Kontrak Endpoint Utama

### 2.1. Modul Autentikasi (`/api/auth/*`)

#### `POST /api/auth/register`
* **Deskripsi**: Pendaftaran akun peserta baru.
* **Akses**: Publik.
* **Payload Request**:
  ```json
  {
    "name": "Budi Pratama",
    "email": "budi@example.com",
    "password": "PasswordKuat123!"
  }
  ```
* **Respons Berhasil (201 Created)**:
  ```json
  {
    "success": true,
    "data": { "id": "cuid_xxx", "email": "budi@example.com", "name": "Budi Pratama" },
    "message": "Pendaftaran berhasil. Silakan masuk."
  }
  ```

#### `POST /api/auth/login`
* **Deskripsi**: Masuk ke dalam sistem dan menyetel cookie sesi aman.
* **Akses**: Publik.
* **Payload Request**:
  ```json
  {
    "email": "budi@example.com",
    "password": "PasswordKuat123!"
  }
  ```
* **Respons Header**: `Set-Cookie: cpns_session=token_xxx; HttpOnly; Secure; SameSite=Lax; Path=/`

---

### 2.2. Modul Simulasi Ujian CAT (`/api/exam/*`)

#### `POST /api/exam/start`
* **Deskripsi**: Membuka sesi ujian baru dan menetapkan batas waktu otoritatif server.
* **Akses**: `PARTICIPANT`.
* **Payload Request**:
  ```json
  { "packageId": "pkg_skd_2026_01" }
  ```
* **Respons Berhasil (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "attemptId": "att_12345",
      "startedAt": "2026-10-09T10:00:00.000Z",
      "expiresAt": "2026-10-09T11:40:00.000Z",
      "totalQuestions": 110
    }
  }
  ```

#### `GET /api/exam/[attemptId]/questions`
* **Deskripsi**: Mengambil daftar butir soal ujian aktif.
* **Proteksi Zero-Leak**: **TIDAK MENGIRIMKAN** kunci benar, bobot poin TKP, maupun pembahasan.
* **Respons Berhasil (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "attemptId": "att_12345",
      "expiresAt": "2026-10-09T11:40:00.000Z",
      "questions": [
        {
          "id": "q_001",
          "orderIndex": 1,
          "category": "TWK",
          "topic": "Pancasila",
          "questionText": "Pancasila sebagai dasar negara memiliki makna...",
          "imageUrl": null,
          "options": [
            { "id": "opt_a", "label": "A", "optionText": "Pedoman hidup berbangsa" },
            { "id": "opt_b", "label": "B", "optionText": "Hukum dasar tertulis tertinggi" }
          ],
          "currentAnswer": { "selectedOptionId": "opt_a", "isFlaggedReview": false }
        }
      ]
    }
  }
  ```

#### `POST /api/exam/[attemptId]/answer` (Autosave Progresif)
* **Deskripsi**: Menyimpan jawaban butir soal secara instan (<300 ms).
* **Payload Request**:
  ```json
  {
    "questionId": "q_001",
    "selectedOptionId": "opt_a",
    "isFlaggedReview": false
  }
  ```
* **Respons (200 OK)**:
  ```json
  { "success": true, "data": { "savedAt": "2026-10-09T10:05:12.300Z" } }
  ```

#### `POST /api/exam/[attemptId]/submit`
* **Deskripsi**: Mengunci lembar jawaban, menghitung skor TWK/TIU/TKP, dan menerbitkan hasil.
* **Respons (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "attemptId": "att_12345",
      "totalScore": 485,
      "twkScore": 110,
      "tiuScore": 145,
      "tkpScore": 230,
      "isPassed": true
    }
  }
  ```

#### `GET /api/exam/[attemptId]/review`
* **Deskripsi**: Mengambil data pembahasan soal untuk fitur Collapsible Review.
* **Proteksi Ketat**: Hanya dapat diakses jika `isCompleted == true` dan pemilik sesi adalah user pembuat attempt atau admin.
* **Respons (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "reviewItems": [
        {
          "questionId": "q_001",
          "orderIndex": 1,
          "category": "TWK",
          "questionText": "Pancasila sebagai dasar negara memiliki makna...",
          "userSelectedOptionId": "opt_a",
          "isCorrect": true,
          "correctOptionId": "opt_a",
          "explanation": "Pembahasan lengkap mengenai makna Pancasila...",
          "reference": "Tap MPR No. III/MPR/2000"
        },
        {
          "questionId": "q_075",
          "orderIndex": 75,
          "category": "TKP",
          "questionText": "Ketika menghadapi rekan kerja yang terlambat mengirimkan laporan...",
          "userSelectedOptionId": "opt_c",
          "earnedScore": 4,
          "maxPossibleScore": 5,
          "explanation": "Opsi C bernilai 4 karena menunjukkan empati dan ketegasan, opsi terbaik adalah D (5 poin)...",
          "optionScoreBreakdown": { "opt_a": 2, "opt_b": 3, "opt_c": 4, "opt_d": 5, "opt_e": 1 }
        }
      ]
    }
  }
  ```

---

### 2.3. Modul Manajemen Admin & Kurasi Paket Ujian (Server Actions)

Semua Server Action di bawah diproteksi oleh fungsi `requireAdmin()` dan mewajibkan sesi aktif dengan role `ADMIN`. Setiap mutasi dicatat secara otomatis ke dalam tabel `AdminAuditLog`.

#### `updateQuestionAction(formData: FormData | object)`
* **Deskripsi**: Memperbarui konten narasi soal, topik, bobot poin/kunci jawaban opsi A–E, rujukan, dan penjelasan secara langsung dari drawer kurasi paket.
* **Akses**: `ADMIN`.
* **Payload Validasi (`updateQuestionSchema`)**:
  ```typescript
  {
    questionId: string; // cuid
    packageId?: string; // id paket untuk revalidasi cache
    topic: string; // min 2 karakter
    difficulty: "MUDAH" | "SEDANG" | "SULIT";
    questionText: string; // min 5 karakter
    imageUrl?: string | null;
    explanation: string; // min 5 karakter
    reference?: string | null;
    correctOptionLabel?: "A" | "B" | "C" | "D" | "E"; // wajib untuk TWK & TIU
    options: Array<{
      id: string;
      label: "A" | "B" | "C" | "D" | "E";
      optionText: string;
      scoreWeight?: number; // 1-5 poin jika kategori TKP
    }>;
  }
  ```
* **Respons Berhasil**:
  ```json
  {
    "success": true,
    "message": "Butir soal berhasil diperbarui."
  }
  ```

#### `cloneExamPackageAction(packageId: string)`
* **Deskripsi**: Melakukan penggandaan (*deep-copy*) paket ujian secara independen. Menghasilkan salinan baru dari entitas `ExamPackage`, seluruh butir `Question`, `AnswerOption`, serta relasi urutan `PackageQuestion` (urutan 1–110). Paket baru berstatus `DRAFT` sehingga aman diedit tanpa memengaruhi paket asal.
* **Akses**: `ADMIN`.
* **Payload Request**:
  ```typescript
  { packageId: string }
  ```
* **Respons Berhasil**:
  ```json
  {
    "success": true,
    "message": "Paket ujian berhasil diduplikasi menjadi draf baru dengan 110 butir soal independen.",
    "newPackageId": "cuid_new_package"
  }
  ```

#### `previewImportPackageAction(raw: unknown)`
* **Deskripsi**: Memeriksa berkas impor paket ujian tanpa menulis apa pun ke basis data. Memparse `raw` dengan skema zod, lalu menjalankan audit yang sama dengan `importExamPackageAction` terhadap komposisi `DEFAULT_PACKAGE_COMPOSITION` (30 TWK, 35 TIU, 45 TKP, dari `src/lib/exam-policy.ts`). Sebagai tambahan, sistem mencari teks soal yang sama persis (setelah trim) di bank soal yang sudah ada dan menambahkannya sebagai WARNING (soal bergambar dikecualikan karena kalimat tanya figural sering sama walau gambarnya berbeda).
* **Akses**: `ADMIN`.
* **Payload Request**: objek paket dengan format yang sama seperti `importExamPackageAction` di bawah.
* **Respons Berhasil**: laporan audit berisi daftar `errors`, `warnings`, jumlah per kategori (`counts`), dan `total`, ditambah `imageRefs` (daftar unik rujukan gambar yang lolos validasi, dipakai untuk thumbnail pratinjau). Laporan yang berisi ERROR tetap dikembalikan dengan `success: true`. Setiap isu memuat `questionIndex` (0-based, `null` untuk isu tingkat paket), `code`, dan `message` berbahasa Indonesia yang menyebut nomor soal (1-based).
  ```json
  {
    "success": true,
    "report": {
      "errors": [
        { "questionIndex": 4, "code": "SOAL_DUPLIKAT", "message": "Soal 5 memiliki teks yang sama dengan soal 2." }
      ],
      "warnings": [
        { "questionIndex": null, "code": "KUNCI_POSISI_TIMPANG", "message": "Kunci TWK didominasi huruf C (45%)." }
      ],
      "counts": { "TWK": 30, "TIU": 35, "TKP": 45 },
      "total": 110
    }
  }
  ```
* **Respons Gagal**: `{ "success": false, "error": "..." }` bila akses ditolak atau `raw` bukan objek paket yang dapat diparse.
* **Kode ERROR (memblokir impor dan publikasi)**:
  * `LABEL_OPSI_TIDAK_VALID`: label opsi tidak tepat A–E atau ada yang duplikat.
  * `SOAL_DUPLIKAT`: teks soal sama dengan soal lain dalam berkas (normalisasi: trim, huruf kecil, spasi ganda dianggap satu). Untuk soal bergambar, yang dibandingkan adalah teks, gambar, dan seluruh opsi sekaligus.
  * `KUNCI_TIDAK_TEPAT_SATU`: soal TWK/TIU tidak memiliki tepat satu opsi dengan `isCorrect: true`.
  * `TKP_BOBOT_TIDAK_VALID`: bobot opsi TKP bukan bilangan bulat 1–5 (0 atau kosong juga ditolak; nilai tidak dikoersi).
  * `TKP_BOBOT_LIMA_TIDAK_TEPAT_SATU`: soal TKP tidak memiliki tepat satu opsi bernilai 5.
  * `KOMPOSISI_TIDAK_SESUAI`: jumlah soal per kategori tidak sama dengan komposisi (satu isu per kategori, menyebut harapan dan jumlah aktual).
* **Kode WARNING (tidak memblokir)**:
  * `KUNCI_POSISI_TIMPANG`: pada kategori TWK/TIU dengan minimal 10 soal, satu huruf menjadi kunci pada lebih dari 40% soal.
  * `KUNCI_HURUF_TIDAK_PERNAH`: ada huruf A–E yang tidak pernah menjadi kunci pada kategori TWK/TIU dengan minimal 10 soal.
  * `KUNCI_OPSI_TERPANJANG`: opsi terpanjang (opsi gambar diabaikan) menjadi kunci pada lebih dari 50% soal TWK/TIU, atau opsi bobot 5 terpanjang pada lebih dari 50% soal TKP.
  * `TKP_BOBOT_TIDAK_BERBEDA`: bobot opsi TKP tidak saling berbeda dalam satu soal.
  * `ALT_GAMBAR_HILANG`: soal dengan `imageUrl` atau opsi gambar tanpa `imageAlt`.
  * `SOAL_SUDAH_ADA_DI_BANK`: teks soal (tanpa gambar) sama persis dengan soal yang sudah ada di basis data. Hanya dari `previewImportPackageAction`.
* **Efek samping**: tidak ada. Pemeriksaan ini hanya membaca data dan tidak menulis ke basis data.

#### `importExamPackageAction(raw: unknown)`
* **Deskripsi**: Mengimpor satu berkas JSON menjadi satu paket ujian utuh berstatus `DRAFT`. Server memvalidasi ulang seluruh isi `raw` dengan skema zod dan menjalankan audit yang sama seperti `previewImportPackageAction`. Impor ditolak bila ada satu pun ERROR, dan laporan audit dikembalikan. Bila lolos, soal disimpan dalam transaksi (`timeout` 60 detik) dengan urutan sistem TWK → TIU → TKP (urutan kemunculan di berkas dipertahankan di dalam tiap kategori), dan `orderIndex` diberi nomor 1..n berurutan.
* **Akses**: `ADMIN`. Setiap impor yang berhasil tercatat di audit log.
* **Perilaku khusus**:
  * Field `number` atau `orderIndex` pada berkas diabaikan; urutan ditentukan sistem.
  * `imageAlt` disimpan pada soal (opsi tidak memiliki kolom keterangan gambar).
  * Opsi yang teksnya diawali `/` atau berakhiran ekstensi gambar diperlakukan sebagai gambar dan wajib memenuhi aturan `imageRefSchema`.
  * Nilai yang tidak valid ditolak, tidak dikoersi diam-diam (misalnya `|| 1` atau pemotongan rentang).
  * Status paket tetap `DRAFT` setelah impor.
* **Format Struktur Data JSON** (`raw`):
  ```json
  {
    "title": "Simulasi CAT SKD CPNS 2026 — Paket Latihan 02",
    "description": "Paket soal latihan SKD berbasis kisi-kisi terbaru.",
    "durationMinutes": 100,
    "twkPassingGrade": 65,
    "tiuPassingGrade": 80,
    "tkpPassingGrade": 166,
    "questions": [
      {
        "category": "TWK",
        "topic": "Nasionalisme",
        "difficulty": "SEDANG",
        "questionText": "...",
        "imageUrl": null,
        "imageAlt": null,
        "explanation": "...",
        "reference": "...",
        "options": [
          { "label": "A", "optionText": "...", "isCorrect": true },
          { "label": "B", "optionText": "...", "isCorrect": false }
        ]
      },
      {
        "category": "TKP",
        "topic": "Pelayanan Publik",
        "difficulty": "SEDANG",
        "questionText": "...",
        "imageUrl": null,
        "imageAlt": null,
        "explanation": "...",
        "reference": "...",
        "options": [
          { "label": "A", "optionText": "...", "scoreWeight": 1 },
          { "label": "B", "optionText": "...", "scoreWeight": 5 }
        ]
      }
    ]
  }
  ```
  Catatan: contoh di atas dipotong; paket nyata wajib berisi tepat 30 soal TWK, 35 soal TIU, dan 45 soal TKP (110 soal). Setiap soal wajib memiliki tepat 5 opsi berlabel A–E. `imageUrl` harus berupa `/assets/soal/<nama-berkas>` atau URL `https://`. Pada TWK/TIU, `scoreWeight` tidak dipakai; pada TKP, setiap opsi wajib memiliki `scoreWeight` 1–5 dan tepat satu opsi bernilai 5.
* **Respons Berhasil**:
  ```json
  {
    "success": true,
    "message": "Paket ujian berhasil diimpor dengan 110 butir soal.",
    "packageId": "cuid_imported_package"
  }
  ```
* **Respons Ditolak** (ada ERROR): `{ "success": false, "report": { "errors": [...], "warnings": [...], "counts": {...}, "total": n } }`, dengan struktur isu yang sama seperti `previewImportPackageAction`.

#### Gerbang publikasi (`togglePackageStatusAction`)
* **Deskripsi**: Ketika status paket diubah menjadi `PUBLISHED`, server memuat seluruh soal dan opsi paket, lalu menjalankan audit yang sama dengan impor. Bila ada ERROR, perubahan status ditolak dan pesan ringkas dikembalikan (maksimal 5 isu pertama, ditambah "dan N lainnya"). WARNING tidak menghalangi publikasi. Perubahan ke status lain tidak berubah perilakunya.

