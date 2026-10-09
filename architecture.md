# Architecture Document — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint B)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Product & Engineering Team

Dokumen arsitektur ini mendefinisikan desain sistem menyeluruh, pemisahan lapisan aplikasi, mekanisme keamanan data, dan skema keabadian (*immutability*) hasil ujian.

---

## 1. Tinjauan Sistem & Diagram Kontainer

Aplikasi dirancang menggunakan paradigma modern Next.js App Router (Full-Stack Monolith terkelola) yang memisahkan eksekusi antara lingkungan Server dan Browser.

```mermaid
graph TD
    ClientBrowser["Browser Peserta / Admin"] -->|HTTPS Requests| CloudflareVercel["Edge Network (Vercel CDN)"]
    
    subgraph AppHost ["Next.js App Router Runtime (Node.js Serverless)"]
        Middleware["Security & Auth Middleware (RBAC)"]
        
        subgraph RouteHandlers ["Rute & Server Actions"]
            PublicPages["Landing & Auth Pages (SSR)"]
            ParticipantApp["Participant Shell (/dashboard - Sidebar-Only)"]
            AdminApp["Admin Console (/admin)"]
            ExamEngine["Exam Engine & Scoring Core"]
            AnswerApi["Progressive Answer Autosave"]
        end
        
        PrismaClient["Prisma ORM Client (Typed Queries)"]
    end
    
    subgraph DataServices ["Layanan Data Eksternal"]
        NeonPooler["Neon Serverless PostgreSQL (PgBouncer Pooler)"]
        ImageCDN["CDN / Public Asset Storage (Gambar Soal Figural/Diagram)"]
    end
    
    CloudflareVercel --> Middleware
    Middleware --> RouteHandlers
    RouteHandlers --> PrismaClient
    PrismaClient --> NeonPooler
    ClientBrowser --> ImageCDN
```

---

## 2. Pemisahan Lapisan Aplikasi (Layered Architecture)

### 2.1. Lapisan Presentasi (Presentation Layer)
1. **Public Zone (`/`, `/login`, `/register`)**:
   * Digerakkan oleh Server Components untuk menghasilkan HTML instan dengan Core Web Vitals optimal.
2. **Participant Zone (`/dashboard/*`)**:
   * Menggunakan arsitektur layout **Sidebar-Only**. Tidak ada top header/navbar konvensional.
   * Modul ruang ujian (`/kerjakan`) dioptimalkan menjadi antarmuka minim gangguan dengan timer di sudut atas dan navigator soal di sisi samping.
3. **Admin Zone (`/admin/*`)**:
   * Antarmuka terisolasi penuh dengan sistem navigasi terpisah dan verifikasi role `ADMIN` di setiap pemanggilan komponen server.

### 2.2. Lapisan Layanan Bisnis (Business Logic Layer)
1. **Exam Engine Service**:
   * `startExamAttempt(userId, packageId)`: Membuka record ujian, memvalidasi ketersediaan paket, dan mengunci timestamp `expiresAt = startedAt + durationMinutes`.
   * `saveProgressiveAnswer(attemptId, questionId, optionId, isFlagged)`: Menyimpan pilihan jawaban secara idempoten via `upsert`.
   * `finalizeExamAttempt(attemptId, userId)`: Menjalankan transaksi evaluasi skor dan mengunci status ujian (`isCompleted = true`).
2. **Scoring Engine Service**:
   * Menerapkan aturan hitung modular:
     * **TWK & TIU**: Mengevaluasi jawaban pilihan terhadap kunci benar (+5 / 0).
     * **TKP**: Mengambil bobot nilai opsi yang dipilih (1 hingga 5 poin).
     * **Threshold Evaluator**: Membandingkan akumulasi skor per kategori terhadap ambang batas kelulusan paket ujian.
3. **Zero-Leak Review Service**:
   * Memastikan bahwa sebelum ujian selesai (`isCompleted == false`), kueri ke basis data **TIDAK PERNAH** memuat atribut `isCorrect`, `correctAnswer`, bobot TKP, maupun teks pembahasan.
   * Kueri detail pembahasan hanya diaktifkan secara eksklusif ketika status attempt telah selesai dan ID pengguna cocok dengan pemilik attempt.

---

## 3. Skema Data Relasional & Immutability Hasil Ujian

Untuk mencegah terjadinya perubahan nilai riwayat di masa depan saat administrator memperbarui bank soal, sistem menggunakan pola snapshot hasil ujian:

```mermaid
erDiagram
    User ||--o{ ExamAttempt : "memiliki"
    ExamPackage ||--o{ ExamAttempt : "dikerjakan dalam"
    ExamPackage ||--o{ PackageQuestion : "berisi"
    Question ||--o{ PackageQuestion : "terdaftar di"
    Question ||--o{ AnswerOption : "memiliki opsi"
    
    ExamAttempt ||--o{ AttemptAnswer : "mencatat jawaban"
    ExamAttempt ||--|| AttemptScore : "menghasilkan skor"
    
    User {
        string id PK
        string email UK
        string name
        string passwordHash
        string role "PARTICIPANT | ADMIN"
        datetime createdAt
    }
    
    ExamPackage {
        string id PK
        string title
        int durationMinutes "default 100"
        int twkPassingGrade "default 65"
        int tiuPassingGrade "default 80"
        int tkpPassingGrade "default 166"
        string status "DRAFT | PUBLISHED | ARCHIVED"
    }
    
    Question {
        string id PK
        string category "TWK | TIU | TKP"
        string topic
        text questionText
        string imageUrl "opsional untuk figural/diagram"
        string imageAlt
        text explanation
    }
    
    AnswerOption {
        string id PK
        string questionId FK
        string label "A | B | C | D | E"
        text optionText
        boolean isCorrect "untuk TWK dan TIU"
        int scoreWeight "1-5 untuk TKP"
    }
    
    ExamAttempt {
        string id PK
        string userId FK
        string packageId FK
        datetime startedAt
        datetime expiresAt
        datetime completedAt
        boolean isCompleted
    }
    
    AttemptAnswer {
        string id PK
        string attemptId FK
        string questionId FK
        string selectedOptionId FK
        boolean isFlaggedReview
        datetime updatedAt
    }
    
    AttemptScore {
        string id PK
        string attemptId FK
        int twkScore
        int tiuScore
        int tkpScore
        int totalScore
        boolean isPassed
        int correctCount
        int incorrectCount
        int unansweredCount
    }
```

### Jaminan Keabadian (Historical Immutability)
* `AttemptScore` menyimpan nilai total dan nilai pecahan per kategori secara permanen dalam bentuk angka riil saat waktu penutupan ujian.
* Perubahan pada bobot opsi atau kunci jawaban di tabel `AnswerOption` di masa depan tidak akan memicu kalkulasi ulang pada riwayat ujian yang telah selesai di masa lampau.

---

## 4. Arsitektur Aset Media & Gambar Soal (Catatan Khusus)

Mengakomodasi kebutuhan soal TIU figural dan diagram skenario TKP dengan keterbatasan Neon PostgreSQL (hanya data relasional):
1. Kolom `imageUrl` bertipe `String` yang menampung alamat URL aman (HTTPS).
2. Mekanisme Penyimpanan:
   * **Paket Bawaan (Seed)**: Gambar disimpan pada folder `/public/assets/soal/` aplikasi.
   * **Admin Input**: Form penambahan soal admin menyediakan field URL dengan validator format gambar (JPG, PNG, WebP, SVG) serta tombol uji pratinjau (*live preview*).
   * **Dukungan CDN Eksternal**: Sistem dirancang agnostik terhadap penyedia CDN eksternal gratis (seperti Cloudinary atau Cloudflare R2).
3. **Fallback & Aksesibilitas**: Setiap gambar dilengkapi atribut `imageAlt` wajib agar dapat dibaca oleh pembaca layar (*screen reader*).
