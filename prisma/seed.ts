import { PrismaClient, Role, QuestionCategory, PackageStatus, ContentStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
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
      title: "Simulasi CAT SKD CPNS 2026 — Paket Latihan 01",
      description: "Paket simulasi komprehensif resmi BKN dengan komposisi lengkap 30 TWK, 35 TIU, dan 45 TKP durasi 100 menit berbobot nilai riil.",
      durationMinutes: 100,
      twkPassingGrade: 65,
      tiuPassingGrade: 80,
      tkpPassingGrade: 166,
      status: PackageStatus.PUBLISHED,
    },
  });

  const createdQuestionIds: string[] = [];

  // =========================================================================
  // 4. GENERASI 30 BUTIR SOAL TWK (TES WAWASAN KEBANGSAAN)
  // =========================================================================
  console.log("📝 Membuat 30 butir soal TWK...");
  const twkTopics = [
    "Pancasila sebagai Dasar Negara",
    "UUD NRI 1945 & Konstitusi",
    "Bhinneka Tunggal Ika",
    "Negara Kesatuan Republik Indonesia",
    "Nasionalisme & Wawasan Nusantara",
    "Bela Negara & Pertahanan",
    "Integritas & Etika Penyelenggara",
    "Bahasa Indonesia Baku & EYD",
  ];

  for (let i = 1; i <= 30; i++) {
    const topic = twkTopics[(i - 1) % twkTopics.length];
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TWK,
        topic,
        difficulty: i % 3 === 0 ? "SULIT" : i % 2 === 0 ? "SEDANG" : "MUDAH",
        questionText: `[TWK Soal No. ${i}] Berdasarkan ketentuan ketatanegaraan Republik Indonesia mengenai ${topic.toLowerCase()}, prinsip dasar yang wajib diimplementasikan oleh setiap aparatur sipil negara dalam menjalankan tugas pengabdian kepada bangsa dan negara adalah...`,
        explanation: `Pembahasan Soal TWK No. ${i}: Berdasarkan regulasi dan doktrin resmi Pancasila/UUD 1945, opsi yang benar menegaskan kepatuhan teguh terhadap konsensus dasar bangsa serta integritas aparatur sipil negara.`,
        reference: `Ketetapan MPR & Modul Resmi Materi TWK BKN 2026 (Ref: TWK-${i})`,
        options: {
          create: [
            { label: "A", optionText: `Mengutamakan kepentingan sektoral dan kelompok demi percepatan program kerja organisasi`, isCorrect: false },
            { label: "B", optionText: `Menjunjung tinggi netralitas, loyalitas pada konstitusi, serta kesetiaan mutlak kepada NKRI`, isCorrect: true },
            { label: "C", optionText: `Mengabaikan aspirasi masyarakat apabila dianggap bertentangan dengan kebijakan internal dinas`, isCorrect: false },
            { label: "D", optionText: `Menjalankan kewajiban semata-mata berdasarkan instruksi pimpinan tanpa pertimbangan hukum`, isCorrect: false },
            { label: "E", optionText: `Membatasi interaksi antarwarga untuk menjaga stabilitas ketertiban formal`, isCorrect: false },
          ],
        },
      },
    });
    createdQuestionIds.push(q.id);
  }

  // =========================================================================
  // 5. GENERASI 35 BUTIR SOAL TIU (TES INTELIGENSIA UMUM)
  // =========================================================================
  console.log("📝 Membuat 35 butir soal TIU...");
  const tiuTopics = [
    "Kemampuan Verbal: Silogisme Logis",
    "Kemampuan Verbal: Analogi Kata",
    "Kemampuan Numerik: Deret Bilangan",
    "Kemampuan Numerik: Berhitung Aritmetika",
    "Kemampuan Numerik: Aljabar & Perbandingan",
    "Kemampuan Figural: Rotasi & Pola Bentuk",
    "Kemampuan Analitis: Posisi & Urutan",
  ];

  for (let i = 1; i <= 35; i++) {
    const topic = tiuTopics[(i - 1) % tiuTopics.length];
    const isFigural = topic.includes("Figural");
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TIU,
        topic,
        difficulty: i % 4 === 0 ? "SULIT" : "SEDANG",
        questionText: isFigural
          ? `[TIU Soal No. ${i}] Perhatikan diagram hubungan pola gambar di bawah ini. Pola transformasi bentuk mengalami rotasi 90 derajat secara berurutan dengan perubahan arsiran. Bentuk kelanjutan yang tepat adalah...`
          : `[TIU Soal No. ${i}] Suatu deret angka memiliki susunan: ${i * 2}, ${i * 4}, ${i * 8}, ${i * 16}, ... Nilai suku berikutnya dan relasi operasional yang menyertainya bernilai...`,
        imageUrl: isFigural ? "/assets/soal/figural-analogi-01.svg" : null,
        imageAlt: isFigural ? "Diagram pola rotasi geometris figural TIU" : null,
        explanation: `Pembahasan Soal TIU No. ${i}: Menggunakan metode deduksi analitis dan rumus barisan deret/rotasi geometris. Langkah pengerjaan matematis membuktikan opsi B adalah nilai yang tepat secara logis.`,
        reference: `Modul Latihan Penalaran Logis & Numerik CAT BKN 2026 (Ref: TIU-${i})`,
        options: {
          create: [
            { label: "A", optionText: isFigural ? "Bentuk trapesium terbalik dengan arsiran diagonal kanan" : `Nilai ${i * 24} dengan pola penjumlahan tetap`, isCorrect: false },
            { label: "B", optionText: isFigural ? "Bentuk segiempat dengan segitiga mengarah ke kanan bawah dan lingkaran arsiran penuh" : `Nilai ${i * 32} dengan rasio pengali dua (rasio geometris)`, isCorrect: true },
            { label: "C", optionText: isFigural ? "Bentuk lingkaran berlubang tanpa elemen arsiran sudut" : `Nilai ${i * 28} dengan pola pengurangan berseri`, isCorrect: false },
            { label: "D", optionText: isFigural ? "Bentuk belah ketupat dengan bayangan simetris kiri" : `Nilai ${i * 20} dengan selisih kuadrat`, isCorrect: false },
            { label: "E", optionText: isFigural ? "Bentuk jajar genjang horizontal tanpa titik fokus" : `Nilai ${i * 18} dengan pola acak`, isCorrect: false },
          ],
        },
      },
    });
    createdQuestionIds.push(q.id);
  }

  // =========================================================================
  // 6. GENERASI 45 BUTIR SOAL TKP (TES KARAKTERISTIK PRIBADI) - BOBOT 1-5
  // =========================================================================
  console.log("📝 Membuat 45 butir soal TKP dengan bobot opsi 1-5 poin...");
  const tkpTopics = [
    "Pelayanan Publik",
    "Jejaring Kerja & Kolaborasi",
    "Sosial Budaya & Adaptasi",
    "Teknologi Informasi & Komunikasi",
    "Profesionalisme Kerja",
    "Anti-Radikalisme & Integritas",
  ];

  for (let i = 1; i <= 45; i++) {
    const topic = tkpTopics[(i - 1) % tkpTopics.length];
    const q = await prisma.question.create({
      data: {
        category: QuestionCategory.TKP,
        topic,
        difficulty: "SEDANG",
        questionText: `[TKP Soal No. ${i}] Anda sedang bertugas di unit ${topic.toLowerCase()} saat terjadi situasi genting di mana target penyelesaian kerja terancam tertunda karena kendala koordinasi lintas instansi. Di sisi lain, masyarakat membutuhkan kepastian layanan seketika. Tindakan prioritas yang Anda ambil adalah...`,
        explanation: `Pembahasan Soal TKP No. ${i}: Standar kompetensi ASN BerAKHLAK mengutamakan integritas, orientasi pelayanan prima, serta kemampuan mengambil inisiatif solutif tanpa menyalahkan orang lain. Opsi B memiliki bobot tertinggi (5 poin) karena proaktif, cepat, dan akuntabel.`,
        reference: `PermenPANRB No. 38/2017 & Standar Indikator Perilaku ASN BerAKHLAK (Ref: TKP-${i})`,
        options: {
          create: [
            { label: "A", optionText: "Menunda seluruh proses layanan hingga seluruh instansi terkait mengirimkan perwakilan resmi ke kantor", scoreWeight: 1 },
            { label: "B", optionText: "Segera berinisiatif menghubungi narahubung terkait secara persuasif sambil melayani pencatatan alternatif agar antrean masyarakat tetap berjalan lancar", scoreWeight: 5 },
            { label: "C", optionText: "Meneruskan keluhan kepada pimpinan dan menunggu arahan tertulis sebelum mengambil langkah apapun", scoreWeight: 3 },
            { label: "D", optionText: "Memberitahukan kepada masyarakat bahwa kendala berasal dari instansi mitra di luar kendali Anda", scoreWeight: 2 },
            { label: "E", optionText: "Membuat pengumuman penyesuaian jadwal layanan dan mendata kontak pemohon untuk segera diprioritaskan saat sistem normal", scoreWeight: 4 },
          ],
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
