import { PrismaClient, Role, QuestionCategory, PackageStatus, ContentStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import { twkQuestions } from "./data/twk-questions";
import { tiuQuestions } from "./data/tiu-questions";
import { tkpQuestions } from "./data/tkp-questions";
import { paket02Meta, paket02Questions } from "./data/paket-02-questions";
import type { SeedQuestion } from "./data/twk-questions";

const prisma = new PrismaClient();

const LOCAL_DB_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const REMOTE_OVERRIDE_VALUE = "ya-hapus-semua-data";

// Seed ini menghapus SELURUH data (pengguna, riwayat ujian, paket) sebelum mengisi ulang.
// Karena itu ia hanya boleh berjalan ke basis data lokal; menjalankannya ke Neon produksi
// akan menghapus akun dan hasil ujian peserta tanpa bisa dikembalikan.
function assertSafeSeedTarget(): void {
  const raw = process.env.DATABASE_URL;
  if (!raw) {
    throw new Error("DATABASE_URL belum diatur; seed dibatalkan.");
  }
  let host: string;
  try {
    host = new URL(raw).hostname;
  } catch {
    throw new Error("DATABASE_URL tidak dapat dibaca sebagai URL; seed dibatalkan.");
  }
  const isLocal = LOCAL_DB_HOSTS.has(host) || host.endsWith(".localhost");
  if (isLocal) return;
  if (process.env.SEED_ALLOW_REMOTE_DB === REMOTE_OVERRIDE_VALUE) {
    console.warn(`⚠️  Seed diizinkan ke basis data non-lokal (${host}) lewat SEED_ALLOW_REMOTE_DB.`);
    return;
  }
  throw new Error(
    `Seed ditolak: DATABASE_URL mengarah ke host non-lokal (${host}). ` +
      `Seed menghapus seluruh data. Jika memang disengaja, set SEED_ALLOW_REMOTE_DB=${REMOTE_OVERRIDE_VALUE}.`
  );
}

// Menyimpan isCorrect/scoreWeight persis seperti berkas data (tanpa normalisasi per kategori),
// karena berkas Paket 02 adalah ekspor dari produksi dan harus menghasilkan data yang sama.
async function createSeedQuestion(qData: SeedQuestion): Promise<string> {
  const isTkp = qData.category === "TKP";
  const q = await prisma.question.create({
    data: {
      category: QuestionCategory[qData.category],
      topic: qData.topic,
      difficulty: qData.difficulty,
      questionText: qData.questionText,
      imageUrl: qData.imageUrl || null,
      imageAlt: qData.imageAlt || null,
      explanation: qData.explanation,
      reference: qData.reference,
      options: {
        create: qData.options.map((opt) => ({
          label: opt.label,
          optionText: opt.optionText,
          isCorrect: Boolean(opt.isCorrect),
          scoreWeight: opt.scoreWeight ?? (isTkp ? 1 : 0),
        })),
      },
    },
  });
  return q.id;
}

async function main() {
  assertSafeSeedTarget();
  console.log("🌱 Menyiapkan basis data relasional simulasi CAT SKD CPNS 2026...");

  // 1. Bersihkan data lama
  await prisma.adminAuditLog.deleteMany();
  await prisma.learningProgress.deleteMany();
  await prisma.learningMaterial.deleteMany();
  await prisma.attemptScore.deleteMany();
  await prisma.attemptAnswer.deleteMany();
  await prisma.examAttempt.deleteMany();
  await prisma.packageQuestion.deleteMany();
  await prisma.examPackage.deleteMany();
  await prisma.answerOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.session.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();

  // 2. Buat Akun Pengguna Default
  const adminPasswordHash = await bcrypt.hash("AdminSecurePassword2026!", 12);
  const participantPasswordHash = await bcrypt.hash("PesertaPassword123!", 12);

  const admin = await prisma.user.create({
    data: {
      email: "admin@simulasicpns.id",
      name: "Administrator Utama",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
    },
  });

  const participant = await prisma.user.create({
    data: {
      email: "peserta@simulasicpns.id",
      name: "Budi Santoso",
      passwordHash: participantPasswordHash,
      role: Role.PARTICIPANT,
    },
  });

  console.log(`👤 Pengguna terbuat: ${admin.email} (ADMIN), ${participant.email} (PARTICIPANT)`);

  // 3. Buat Paket Ujian Standar BKN 2026 (110 Butir, 100 Menit)
  const examPackage = await prisma.examPackage.create({
    data: {
      title: "Simulasi CAT SKD CPNS 2026 — Paket Latihan 01 (Revisi)",
      description:
        "Paket simulasi SKD dengan komposisi 30 TWK, 35 TIU, dan 45 TKP, durasi 100 menit. " +
        "Revisi Desember 2026: sebaran kunci jawaban, bobot TKP 1–5, dan pembahasan diperbaiki.",
      durationMinutes: 100,
      twkPassingGrade: 65,
      tiuPassingGrade: 80,
      tkpPassingGrade: 166,
      status: PackageStatus.PUBLISHED,
    },
  });

  const createdQuestionIds: string[] = [];

  // =========================================================================
  // 4. GENERASI 30 BUTIR SOAL TWK (TES WAWASAN KEBANGSAAN) - DATASET UNIK
  // =========================================================================
  console.log(`📝 Menyimpan ${twkQuestions.length} butir soal TWK autentik & bervariasi...`);
  for (const qData of twkQuestions) {
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TWK,
        topic: qData.topic,
        difficulty: qData.difficulty,
        questionText: qData.questionText,
        imageUrl: qData.imageUrl || null,
        imageAlt: qData.imageAlt || null,
        explanation: qData.explanation,
        reference: qData.reference,
        options: {
          create: qData.options.map((opt) => ({
            label: opt.label,
            optionText: opt.optionText,
            isCorrect: Boolean(opt.isCorrect),
            scoreWeight: 0,
          })),
        },
      },
    });
    createdQuestionIds.push(q.id);
  }

  // =========================================================================
  // 5. GENERASI 35 BUTIR SOAL TIU (TES INTELIGENSIA UMUM) - TERMASUK FIGURAL SVG
  // =========================================================================
  console.log(`📝 Menyimpan ${tiuQuestions.length} butir soal TIU (Verbal, Numerik, Figural SVG)...`);
  for (const qData of tiuQuestions) {
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TIU,
        topic: qData.topic,
        difficulty: qData.difficulty,
        questionText: qData.questionText,
        imageUrl: qData.imageUrl || null,
        imageAlt: qData.imageAlt || null,
        explanation: qData.explanation,
        reference: qData.reference,
        options: {
          create: qData.options.map((opt) => ({
            label: opt.label,
            optionText: opt.optionText,
            isCorrect: Boolean(opt.isCorrect),
            scoreWeight: 0,
          })),
        },
      },
    });
    createdQuestionIds.push(q.id);
  }

  // =========================================================================
  // 6. GENERASI 45 BUTIR SOAL TKP (TES KARAKTERISTIK PRIBADI) - BOBOT 1-5 POIN
  // =========================================================================
  console.log(`📝 Menyimpan ${tkpQuestions.length} butir soal TKP dengan bobot opsi 1-5 poin...`);
  for (const qData of tkpQuestions) {
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TKP,
        topic: qData.topic,
        difficulty: qData.difficulty,
        questionText: qData.questionText,
        imageUrl: qData.imageUrl || null,
        imageAlt: qData.imageAlt || null,
        explanation: qData.explanation,
        reference: qData.reference,
        options: {
          create: qData.options.map((opt) => ({
            label: opt.label,
            optionText: opt.optionText,
            isCorrect: false,
            scoreWeight: opt.scoreWeight ?? 1,
          })),
        },
      },
    });
    createdQuestionIds.push(q.id);
  }

  // 7. Hubungkan Semua 110 Butir Soal ke Paket Ujian Secara Berurutan
  console.log(`🔗 Menghubungkan ${createdQuestionIds.length} butir soal ke paket ujian...`);
  await prisma.packageQuestion.createMany({
    data: createdQuestionIds.map((qId, index) => ({
      packageId: examPackage.id,
      questionId: qId,
      orderIndex: index + 1,
    })),
  });

  // 7b. Paket Latihan 02 (HOTS), dari berkas hasil ekspor basis data produksi
  console.log(`📝 Menyimpan ${paket02Questions.length} butir soal Paket Latihan 02...`);
  const paket02 = await prisma.examPackage.create({
    data: { ...paket02Meta, status: PackageStatus.PUBLISHED },
  });
  const paket02QuestionIds: string[] = [];
  for (const qData of paket02Questions) {
    paket02QuestionIds.push(await createSeedQuestion(qData));
  }
  await prisma.packageQuestion.createMany({
    data: paket02QuestionIds.map((qId, index) => ({
      packageId: paket02.id,
      questionId: qId,
      orderIndex: index + 1,
    })),
  });

  // 8. Buat Modul Materi Belajar Resmi
  console.log("📚 Membuat modul materi pembelajaran mandiri...");
  await prisma.learningMaterial.createMany({
    data: [
      {
        category: QuestionCategory.TWK,
        title: "Pilar Negara: Pemahaman Mendalam Butir-Butir Pancasila",
        slug: "pilar-negara-pancasila",
        content: `Pancasila bukan sekadar hafalan lima sila dalam upacara kenegaraan. Dalam tes CAT BKN, butir soal TWK menguji pemahaman aplikatif dan rasionalisasi tindakan warga negara sesuai nilai dasar Pancasila:

1. Sila Pertama (Ketuhanan Yang Maha Esa): Mengembangkan toleransi, saling menghormati kebebasan beribadah, dan tidak memaksakan agama/kepercayaan kepada orang lain.
2. Sila Kedua (Kemanusiaan yang Adil dan Beradab): Mengakui persamaan derajat, gemar melakukan kegiatan kemanusiaan, dan berani membela kebenaran serta keadilan.
3. Sila Ketiga (Persatuan Indonesia): Menempatkan persatuan, kesatuan, kepentingan, dan keselamatan bangsa di atas kepentingan pribadi maupun golongan.
4. Sila Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan): Mengutamakan musyawarah dalam mengambil keputusan bersama dan tidak memaksakan kehendak kepada orang lain.
5. Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia): Mengembangkan perbuatan luhur yang mencerminkan sikap kekeluargaan dan gotong royong, menjaga keseimbangan antara hak dan kewajiban.`,
        readingTimeMinutes: 7,
        status: ContentStatus.PUBLISHED,
        orderIndex: 1,
      },
      {
        category: QuestionCategory.TIU,
        title: "Trik Cepat Silogisme & Logika Posisi CAT BKN",
        slug: "trik-cepat-silogisme-tiu",
        content: `Menyelesaikan penalaran logis pada ujian CAT SKD menuntut ketepatan dalam waktu singkat. Hindari berdebat dengan kebenaran faktual dunia nyata, fokuslah pada validitas premis yang diberikan:

1. Hukum Modus Ponens:
   Premis 1: Jika P maka Q (P → Q)
   Premis 2: P
   Kesimpulan: Q

2. Hukum Modus Tollens:
   Premis 1: Jika P maka Q (P → Q)
   Premis 2: Bukan Q (~Q)
   Kesimpulan: Bukan P (~P)

3. Hukum Silogisme:
   Premis 1: Jika P maka Q (P → Q)
   Premis 2: Jika Q maka R (Q → R)
   Kesimpulan: Jika P maka R (P → R)

Kunci praktis: Kata "Semua" dinegasikan menjadi "Ada/Beberapa yang tidak". Sebaliknya, kata "Ada/Beberapa" dinegasikan menjadi "Semua tidak".`,
        readingTimeMinutes: 6,
        status: ContentStatus.PUBLISHED,
        orderIndex: 1,
      },
      {
        category: QuestionCategory.TKP,
        title: "Strategi Meraih Skor Maksimal 5 Poin pada Soal TKP",
        slug: "strategi-skor-5-tkp",
        content: `Soal Tes Karakteristik Pribadi (TKP) tidak memiliki jawaban yang benar mutlak atau salah mutlak, melainkan gradasi bobot nilai 1 sampai 5 poin. Kunci meraih skor di atas ambang batas (Passing Grade 166) adalah selalu memilih opsi yang mencerminkan profil ASN BerAKHLAK:

1. Berorientasi Pelayanan: Utamakan kebutuhan publik di atas kenyamanan pribadi. Jangan bersikap kaku (rigid) saat ada jalan keluar prosedural yang sah.
2. Akuntabel: Berani bertanggung jawab atas pekerjaan, tidak melempar kesalahan kepada rekan kerja atau mitra.
3. Kompeten: Senantiasa mencari solusi, berinisiatif belajar dan menyelesaikan masalah secara profesional.
4. Harmonis: Menghargai perbedaan latar belakang suku, agama, dan budaya di lingkungan kantor.
5. Loyal: Menjaga rahasia jabatan dan nama baik instansi negara.
6. Adaptif: Cepat menguasai teknologi baru dan tanggap terhadap perubahan regulasi.
7. Kolaboratif: Mengajak pihak lain bekerja sama demi kepentingan bersama yang lebih luas.`,
        readingTimeMinutes: 8,
        status: ContentStatus.PUBLISHED,
        orderIndex: 1,
      },
    ],
  });

  console.log("🎉 Seeding database 110 soal SKD dan modul belajar selesai dengan gemilang!");
}

main()
  .catch((e) => {
    console.error("❌ Terjadi galat saat seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
