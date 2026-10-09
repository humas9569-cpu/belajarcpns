import { z } from "zod";

export const answerOptionSchema = z.object({
  label: z.enum(["A", "B", "C", "D", "E"]),
  optionText: z.string().min(1, { message: "Teks opsi tidak boleh kosong" }),
  isCorrect: z.boolean().default(false),
  scoreWeight: z.number().int().min(0).max(5).default(0),
});

export const questionSchema = z.object({
  category: z.enum(["TWK", "TIU", "TKP"]),
  topic: z.string().min(1, { message: "Topik materi wajib diisi" }),
  difficulty: z.enum(["MUDAH", "SEDANG", "SULIT"]).default("SEDANG"),
  questionText: z.string().min(5, { message: "Teks soal minimal 5 karakter" }),
  imageUrl: z
    .string()
    .url({ message: "Format URL gambar tidak valid" })
    .optional()
    .nullable()
    .or(z.literal("")),
  imageAlt: z.string().optional().nullable(),
  explanation: z.string().min(5, { message: "Pembahasan soal wajib diisi" }),
  reference: z.string().optional().nullable(),
  options: z.array(answerOptionSchema).length(5, {
    message: "Soal harus memiliki tepat 5 opsi jawaban (A, B, C, D, E)",
  }),
});

export type QuestionInput = z.infer<typeof questionSchema>;
