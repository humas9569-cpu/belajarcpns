import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { finalizeExamAttemptAction } from "@/lib/actions/exam";

export async function POST(
  request: Request,
  props: { params: Promise<{ attemptId: string }> }
) {
  try {
    const params = await props.params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak. Sesi tidak ditemukan." },
        { status: 401 }
      );
    }

    const result = await finalizeExamAttemptAction(params.attemptId);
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
        totalScore: result.totalScore,
        twkScore: result.twkScore,
        tiuScore: result.tiuScore,
        tkpScore: result.tkpScore,
        isPassed: result.isPassed,
      },
    });
  } catch (error) {
    console.error("API /api/exam/[attemptId]/submit error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server internal." },
      { status: 500 }
    );
  }
}
