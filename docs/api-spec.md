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

#### `importExamPackageAction(jsonData: string)`
* **Deskripsi**: Mengimpor secara massal satu paket ujian baru berserta butir soal dari data terstruktur JSON (mendukung ekspor/impor spreadsheet). Memvalidasi kuota tepat PermenPAN-RB (30 TWK, 35 TIU, 45 TKP) dan kelengkapan 5 opsi (A–E).
* **Akses**: `ADMIN`.
* **Format Struktur Data JSON**:
  ```json
  {
    "title": "Simulasi CAT SKD CPNS 2026 — Paket Latihan 02",
    "description": "Paket soal resmi latihan SKD berbasis kisi-kisi terbaru.",
    "durationMinutes": 100,
    "twkPassingGrade": 65,
    "tiuPassingGrade": 80,
    "tkpPassingGrade": 166,
    "questions": [
      {
        "orderIndex": 1,
        "category": "TWK",
        "topic": "Nasionalisme",
        "difficulty": "SEDANG",
        "questionText": "...",
        "imageUrl": null,
        "explanation": "...",
        "reference": "...",
        "options": [
          { "label": "A", "optionText": "...", "isCorrect": true, "scoreWeight": 0 },
          { "label": "B", "optionText": "...", "isCorrect": false, "scoreWeight": 0 }
        ]
      }
    ]
  }
  ```
* **Respons Berhasil**:
  ```json
  {
    "success": true,
    "message": "Paket ujian berhasil diimpor dengan 110 butir soal.",
    "packageId": "cuid_imported_package"
  }
  ```

