import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { startExamAttemptAction } from "@/lib/actions/exam";
import { z } from "zod";

const startSchema = z.object({
  packageId: z.string().min(1, "ID paket ujian wajib disertakan"),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak. Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = startSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Payload tidak valid." },
        { status: 400 }
      );
    }

    const result = await startExamAttemptAction(parsed.data.packageId);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        attemptId: result.attemptId,
      },
    });
  } catch (error) {
    console.error("API /api/exam/start error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server internal." },
      { status: 500 }
    );
  }
}
