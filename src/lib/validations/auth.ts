import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Nama lengkap minimal 2 karakter" })
    .max(100, { message: "Nama terlalu panjang" }),
  email: z
    .string()
    .email({ message: "Format email tidak valid" })
    .toLowerCase(),
  password: z
    .string()
    .min(8, { message: "Kata sandi minimal 8 karakter" })
    .max(100, { message: "Kata sandi maksimal 100 karakter" }),
});

export const loginSchema = z.object({
  email: z
    .string()
    .email({ message: "Format email tidak valid" })
    .toLowerCase(),
  password: z
    .string()
    .min(1, { message: "Kata sandi wajib diisi" }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email({ message: "Format email tidak valid" })
    .toLowerCase(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, { message: "Token wajib disertakan" }),
  password: z
    .string()
    .min(8, { message: "Kata sandi minimal 8 karakter" })
    .max(100, { message: "Kata sandi maksimal 100 karakter" }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
