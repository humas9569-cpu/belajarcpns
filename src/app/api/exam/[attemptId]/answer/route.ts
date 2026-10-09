import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { saveAnswerAction } from "@/lib/actions/exam";
import { z } from "zod";

const answerSchema = z.object({
  questionId: z.string().min(1, "Question ID wajib diisi"),
  selectedOptionId: z.string().nullable().optional(),
  isFlaggedReview: z.boolean().default(false),
});

export async function POST(
  request: Request,
  props: { params: Promise<{ attemptId: string }> }
) {
  try {
    const params = await props.params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak. Sesi tidak valid." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = answerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Payload tidak valid." },
        { status: 400 }
      );
    }

    const result = await saveAnswerAction(
      params.attemptId,
      parsed.data.questionId,
      parsed.data.selectedOptionId ?? null,
      parsed.data.isFlaggedReview
    );

    if (!result.success) {
      if (result.isExpired) {
        return NextResponse.json(
          { success: false, error: result.error, isExpired: true },
          { status: 410 } // 410 Gone / Expired
        );
      }
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        savedAt: result.savedAt,
      },
    });
  } catch (error) {
    console.error("API /api/exam/[attemptId]/answer error:", error);
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan server internal." },
      { status: 500 }
    );
  }
}
