# Database Specification & Schema — CPNS SKD Simulation SaaS Platform

* **Status**: Draft (Menunggu Konfirmasi Checkpoint C)
* **Versi**: 1.0.0
* **Diperbarui**: 2026-10-09
* **Pemilik**: CPNS Database & Backend Team

Dokumen ini mendefinisikan rancangan skema relasional, indeks performa, aturan integritas data, dan strategi migrasi basis data menggunakan Prisma ORM dan PostgreSQL (Neon Serverless).

---

## 1. Definisi Skema Lengkap (Prisma Schema Reference)

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// -------------------------------------------------------------
// ENUMS
// -------------------------------------------------------------

enum Role {
  PARTICIPANT
  ADMIN
}

enum QuestionCategory {
  TWK
  TIU
  TKP
}

enum PackageStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum ContentStatus {
  DRAFT
  PUBLISHED
}

// -------------------------------------------------------------
// USER & AUTHENTICATION
// -------------------------------------------------------------

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  passwordHash  String
  role          Role      @default(PARTICIPANT)
  isSuspended   Boolean   @default(false)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions      Session[]
  resetTokens   PasswordResetToken[]
  examAttempts  ExamAttempt[]
  readProgress  LearningProgress[]
  auditLogs     AdminAuditLog[]

  @@index([role])
  @@index([isSuspended])
}

model Session {
  id           String   @id @default(cuid())
  userId       String
  token        String   @unique
  expiresAt    DateTime
  createdAt    DateTime @default(now())

  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([token])
}

model PasswordResetToken {
  id           String   @id @default(cuid())
  userId       String
  token        String   @unique
  expiresAt    DateTime
  createdAt    DateTime @default(now())

  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([token])
}

// -------------------------------------------------------------
// BANK SOAL & OPSI JAWABAN
// -------------------------------------------------------------

model Question {
  id            String           @id @default(cuid())
  category      QuestionCategory
  topic         String
  difficulty    String           @default("SEDANG") // MUDAH, SEDANG, SULIT
  questionText  String           @db.Text
  imageUrl      String?          // Alamat URL gambar (figural TIU / diagram TKP)
  imageAlt      String?          // Keterangan gambar untuk aksesibilitas
  explanation   String           @db.Text
  reference     String?          // Sumber rujukan materi / undang-undang
  createdAt     DateTime         @default(now())
  updatedAt     DateTime         @updatedAt

  options       AnswerOption[]
  packageLinks  PackageQuestion[]
  attemptAnswers AttemptAnswer[]

  @@index([category])
  @@index([topic])
}

model AnswerOption {
  id           String    @id @default(cuid())
  questionId   String
  label        String    // A, B, C, D, E
  optionText   String    @db.Text
  isCorrect    Boolean   @default(false) // Relevan untuk TWK & TIU
  scoreWeight  Int       @default(0)     // Relevan untuk TKP (skala 1-5 poin)

  question     Question  @relation(fields: [questionId], references: [id], onDelete: Cascade)
  chosenInAnswers AttemptAnswer[]

  @@unique([questionId, label])
  @@index([questionId])
}

// -------------------------------------------------------------
// PAKET UJIAN & RELASI SOAL
// -------------------------------------------------------------

model ExamPackage {
  id               String        @id @default(cuid())
  title            String
  description      String?       @db.Text
  durationMinutes  Int           @default(100) // Standar 100 menit
  twkPassingGrade  Int           @default(65)  // Nilai ambang batas TWK
  tiuPassingGrade  Int           @default(80)  // Nilai ambang batas TIU
  tkpPassingGrade  Int           @default(166) // Nilai ambang batas TKP
  status           PackageStatus @default(DRAFT)
  createdAt        DateTime      @default(now())
  updatedAt        DateTime      @updatedAt

  packageQuestions PackageQuestion[]
  attempts         ExamAttempt[]

  @@index([status])
}

model PackageQuestion {
  id         String      @id @default(cuid())
  packageId  String
  questionId String
  orderIndex Int

  package    ExamPackage @relation(fields: [packageId], references: [id], onDelete: Cascade)
  question   Question    @relation(fields: [questionId], references: [id], onDelete: Cascade)

  @@unique([packageId, questionId])
  @@unique([packageId, orderIndex])
  @@index([packageId])
}

// -------------------------------------------------------------
// SESI PENGERJAAN & HASIL UJIAN
// -------------------------------------------------------------

model ExamAttempt {
  id          String        @id @default(cuid())
  userId      String
  packageId   String
  startedAt   DateTime      @default(now())
  expiresAt   DateTime      // Waktu batas mutlak server
  completedAt DateTime?
  isCompleted Boolean       @default(false)

  user        User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  package     ExamPackage   @relation(fields: [packageId], references: [id], onDelete: Cascade)
  answers     AttemptAnswer[]
  score       AttemptScore?

  @@index([userId])
  @@index([packageId])
  @@index([isCompleted])
}

model AttemptAnswer {
  id               String        @id @default(cuid())
  attemptId        String
  questionId       String
  selectedOptionId String?
  isFlaggedReview  Boolean       @default(false)
  updatedAt        DateTime      @updatedAt

  attempt          ExamAttempt   @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  question         Question      @relation(fields: [questionId], references: [id], onDelete: Cascade)
  selectedOption   AnswerOption? @relation(fields: [selectedOptionId], references: [id], onDelete: SetNull)

  @@unique([attemptId, questionId]) // Satu attempt hanya punya 1 record jawaban per soal (idempotent upsert)
  @@index([attemptId])
}

model AttemptScore {
  id               String      @id @default(cuid())
  attemptId        String      @unique
  twkScore         Int
  tiuScore         Int
  tkpScore         Int
  totalScore       Int
  isPassed         Boolean     // True jika TWK, TIU, TKP seluruhnya memenuhi passing grade
  correctCount     Int
  incorrectCount   Int
  unansweredCount  Int
  createdAt        DateTime    @default(now())

  attempt          ExamAttempt @relation(fields: [attemptId], references: [id], onDelete: Cascade)
}

// -------------------------------------------------------------
// PUSAT BELAJAR (LEARNING CENTER)
// -------------------------------------------------------------

model LearningMaterial {
  id                  String           @id @default(cuid())
  category            QuestionCategory
  title               String
  slug                String           @unique
  content             String           @db.Text
  readingTimeMinutes  Int              @default(5)
  status              ContentStatus    @default(DRAFT)
  orderIndex          Int              @default(0)
  createdAt           DateTime         @default(now())
  updatedAt           DateTime         @updatedAt

  progress            LearningProgress[]

  @@index([category, status])
  @@index([slug])
}

model LearningProgress {
  id          String           @id @default(cuid())
  userId      String
  materialId  String
  isCompleted Boolean          @default(false)
  lastReadAt  DateTime         @default(now())

  user        User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  material    LearningMaterial @relation(fields: [materialId], references: [id], onDelete: Cascade)

  @@unique([userId, materialId])
  @@index([userId])
}

// -------------------------------------------------------------
// AUDIT LOG
// -------------------------------------------------------------

model AdminAuditLog {
  id           String   @id @default(cuid())
  adminId      String
  action       String   // e.g. "UPDATE_USER_ROLE", "PUBLISH_PACKAGE"
  targetEntity String   // e.g. "User", "ExamPackage", "Question"
  entityId     String
  details      String?  @db.Text
  createdAt    DateTime @default(now())

  admin        User     @relation(fields: [adminId], references: [id], onDelete: Cascade)

  @@index([adminId])
  @@index([createdAt])
}
```

---

## 2. Integritas Relasional & Ketahanan Mutasi

1. **Upsert Idempoten Lembar Jawaban**:
   * Kunci unik gabungan `@@unique([attemptId, questionId])` pada tabel `AttemptAnswer` menjamin bahwa kueri autosave saat peserta memilih jawaban tidak pernah menduplikasi baris. Operasi selalu menggunakan `prisma.attemptAnswer.upsert`.
2. **Kaskade Aman**:
   * Menghapus bank soal tidak dapat dilakukan secara sembarangan jika sudah berelasi dengan paket aktif. Jika user dihapus, seluruh riwayat sesi dan attempt ikut terhapus (`onDelete: Cascade`) demi kepatuhan privasi.
3. **Pemisahan Kunci Jawaban**:
   * Opsi `isCorrect` dan `scoreWeight` berada di tabel `AnswerOption`. Kueri endpoint ujian berjalan hanya melakukan `select: { id: true, label: true, optionText: true }` untuk memproteksi kerahasiaan lembar kunci.
4. **Isolasi Soal Antar-Paket (Deep-Copy vs Shared Pointers)**:
   * Setiap paket ujian (`ExamPackage`) menghubungkan 110 butir soal melalui tabel perantara `PackageQuestion(packageId, questionId, orderIndex)`.
   * Pada operasi kloning paket (`cloneExamPackageAction`), sistem menerapkan strategi **Deep Copy**: seluruh baris `Question` dan `AnswerOption` digandakan menjadi entitas baru dengan ID independen. Hal ini menjamin bahwa revisi narasi atau kunci pada Paket 2 tidak pernah secara tidak sengaja mengubah isi Paket 1 (*zero side-effects*).
5. **Dukungan Soal & Opsi Figural Berbasis Gambar/SVG**:
   * Kolom `Question.imageUrl` menyimpan path absolut/relatif aman (misalnya `/assets/soal/figural-soal-061.svg`) untuk stimulus diagram atau rotasi figural.
   * Pada butir soal figural (nomor 61–70), kolom `AnswerOption.optionText` dapat berisi path file gambar SVG (misalnya `/assets/soal/figural-opsi-061-A.svg`) atau tag teks deskriptif, didukung oleh renderer otomatis komponen antarmuka yang mendeteksi akhiran `.svg`/`.png`/`.webp` dan menampilkan gambar secara responsif.
6. **Audit Trail Mutasi Admin**:
   * Setiap operasi mutasi bank soal (`updateQuestionAction`, `cloneExamPackageAction`, `importExamPackageAction`) mencatat entri otomatis pada `AdminAuditLog(adminId, action, targetEntity, entityId, details)` untuk keperluan pelacakan dan kepatuhan operasional.
