"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword, createSession, destroySession } from "@/lib/auth";
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "@/lib/validations/auth";
import { Role } from "@/types";

export type ActionResponse<T = unknown> = {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
};

export async function registerAction(
  formData: unknown
): Promise<ActionResponse<{ role: Role }>> {
  try {
    const parse = registerSchema.safeParse(formData);
    if (!parse.success) {
      return {
        success: false,
        error: parse.error.issues[0]?.message ?? "Data pendaftaran tidak valid",
      };
    }

    const { name, email, password } = parse.data;

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        success: false,
        error: "Email sudah terdaftar. Silakan gunakan email lain atau masuk.",
      };
    }

    const passwordHash = await hashPassword(password);

    // Hardcoded role PARTICIPANT untuk pendaftaran mandiri (Cegah Privilege Escalation)
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "PARTICIPANT",
      },
    });

    await createSession(user.id);

    return {
      success: true,
      message: "Pendaftaran akun berhasil.",
      data: { role: user.role as Role },
    };
  } catch (err) {
    console.error("Register Error:", err);
    return {
      success: false,
      error: "Terjadi gangguan sistem saat pendaftaran. Silakan coba lagi.",
    };
  }
}

export async function loginAction(
  formData: unknown
): Promise<ActionResponse<{ role: Role }>> {
  try {
    const parse = loginSchema.safeParse(formData);
    if (!parse.success) {
      return {
        success: false,
        error: parse.error.issues[0]?.message ?? "Data login tidak valid",
      };
    }

    const { email, password } = parse.data;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        success: false,
        error: "Email atau kata sandi tidak sesuai.",
      };
    }

    if (user.isSuspended) {
      return {
        success: false,
        error: "Akun Anda sedang dinonaktifkan. Silakan hubungi administrator.",
      };
    }

    const isMatch = await verifyPassword(password, user.passwordHash);
    if (!isMatch) {
      return {
        success: false,
        error: "Email atau kata sandi tidak sesuai.",
      };
    }

    await createSession(user.id);

    return {
      success: true,
      message: "Berhasil masuk.",
      data: { role: user.role as Role },
    };
  } catch (err) {
    console.error("Login Error:", err);
    return {
      success: false,
      error: "Terjadi kesalahan pada sistem saat masuk.",
    };
  }
}

export async function logoutAction(): Promise<ActionResponse> {
  try {
    await destroySession();
    return {
      success: true,
      message: "Berhasil keluar dari sistem.",
    };
  } catch (err) {
    console.error("Logout Error:", err);
    return {
      success: false,
      error: "Gagal memproses keluar.",
    };
  }
}

export async function handleLogoutForm(): Promise<void> {
  await destroySession();
  redirect("/login");
}

export async function forgotPasswordAction(
  formData: unknown
): Promise<ActionResponse<{ token?: string }>> {
  try {
    const parse = forgotPasswordSchema.safeParse(formData);
    if (!parse.success) {
      return {
        success: false,
        error: parse.error.issues[0]?.message ?? "Email tidak valid",
      };
    }

    const { email } = parse.data;
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Lindungi dari user enumeration (selalu tampilkan pesan sukses)
    if (!user) {
      return {
        success: true,
        message: "Jika email terdaftar, tautan pemulihan kata sandi telah disiapkan.",
      };
    }

    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 jam

    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    return {
      success: true,
      message: "Instruksi reset kata sandi telah diproses.",
      // Sertakan token untuk kemudahan pengujian di MVP (development simulation)
      data: process.env.NODE_ENV !== "production" ? { token } : undefined,
    };
  } catch (err) {
    console.error("Forgot Password Error:", err);
    return {
      success: false,
      error: "Gagal memproses pemulihan kata sandi.",
    };
  }
}

export async function resetPasswordAction(
  formData: unknown
): Promise<ActionResponse> {
  try {
    const parse = resetPasswordSchema.safeParse(formData);
    if (!parse.success) {
      return {
        success: false,
        error: parse.error.issues[0]?.message ?? "Data reset sandi tidak valid",
      };
    }

    const { token, password } = parse.data;

    const resetRecord = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!resetRecord || resetRecord.expiresAt < new Date()) {
      return {
        success: false,
        error: "Token pemulihan tidak valid atau telah kedaluwarsa. Silakan ajukan ulang.",
      };
    }

    const newHash = await hashPassword(password);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: resetRecord.userId },
        data: { passwordHash: newHash },
      }),
      prisma.passwordResetToken.deleteMany({
        where: { userId: resetRecord.userId },
      }),
      prisma.session.deleteMany({
        where: { userId: resetRecord.userId },
      }),
    ]);

    return {
      success: true,
      message: "Kata sandi berhasil diperbarui. Silakan masuk menggunakan kata sandi baru.",
    };
  } catch (err) {
    console.error("Reset Password Error:", err);
    return {
      success: false,
      error: "Gagal memperbarui kata sandi.",
    };
  }
}

export async function updateProfileAction(data: { name: string }): Promise<ActionResponse> {
  try {
    const { getCurrentUser } = await import("@/lib/auth");
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Sesi tidak valid." };
    }

    if (!data.name || data.name.trim().length < 2) {
      return { success: false, error: "Nama lengkap minimal 2 karakter." };
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { name: data.name.trim() },
    });

    const { revalidatePath } = await import("next/cache");
    revalidatePath("/dashboard/profil");

    return {
      success: true,
      message: "Profil berhasil diperbarui.",
    };
  } catch (err) {
    console.error("Update Profile Error:", err);
    return { success: false, error: "Gagal memperbarui profil." };
  }
}

export async function changePasswordAction(data: {
  oldPassword: string;
  newPassword: string;
}): Promise<ActionResponse> {
  try {
    const { getCurrentUser } = await import("@/lib/auth");
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Sesi tidak valid." };
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    if (!dbUser) {
      return { success: false, error: "Pengguna tidak ditemukan." };
    }

    const isValid = await verifyPassword(data.oldPassword, dbUser.passwordHash);
    if (!isValid) {
      return { success: false, error: "Kata sandi saat ini salah." };
    }

    if (!data.newPassword || data.newPassword.length < 8) {
      return { success: false, error: "Kata sandi baru minimal 8 karakter." };
    }

    const newHash = await hashPassword(data.newPassword);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return {
      success: true,
      message: "Kata sandi berhasil diubah.",
    };
  } catch (err) {
    console.error("Change Password Error:", err);
    return { success: false, error: "Gagal mengubah kata sandi." };
  }
}

