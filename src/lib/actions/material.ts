"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function markMaterialProgressAction(
  materialId: string,
  isCompleted: boolean
): Promise<{ success: boolean; error?: string }> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Sesi tidak valid." };
    }

    await prisma.learningProgress.upsert({
      where: {
        userId_materialId: {
          userId: user.id,
          materialId,
        },
      },
      create: {
        userId: user.id,
        materialId,
        isCompleted,
        lastReadAt: new Date(),
      },
      update: {
        isCompleted,
        lastReadAt: new Date(),
      },
    });

    revalidatePath("/dashboard/materi");
    return { success: true };
  } catch (error) {
    console.error("Gagal mencatat progres belajar:", error);
    return { success: false, error: "Gagal memperbarui progres baca." };
  }
}
