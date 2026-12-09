"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ExamHeader } from "@/components/exam/exam-header";
import { QuestionViewer, QuestionData } from "@/components/exam/question-viewer";
import { QuestionNavigator } from "@/components/exam/question-navigator";
import { ExamSubmitDialog } from "@/components/exam/exam-submit-dialog";
import { finalizeExamAttemptAction, saveAnswerAction } from "@/lib/actions/exam";

interface ExamRoomProps {
  attemptId: string;
  packageId: string;
  packageTitle: string;
  userName: string;
  expiresAt: string;
  questions: QuestionData[];
  initialAnswers: Record<string, { selectedOptionId: string | null; isFlaggedReview: boolean }>;
}

export function ExamRoom({
  attemptId,
  packageTitle,
  userName,
  expiresAt,
  questions,
  initialAnswers,
}: ExamRoomProps) {
  const router = useRouter();

  // 1. State Ujian
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const [answers, setAnswers] = React.useState<
    Record<string, { selectedOptionId: string | null; isFlaggedReview: boolean }>
  >(initialAnswers);
  const [saveStatus, setSaveStatus] = React.useState<"idle" | "saving" | "saved" | "error">("idle");
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = React.useState<boolean>(false);
  const [isTimeoutAutoSubmit, setIsTimeoutAutoSubmit] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);

  // 2. Hitung Sisa Waktu (Countdown Timer)
  const calculateRemaining = React.useCallback(() => {
    const end = new Date(expiresAt).getTime();
    const now = Date.now();
    const diff = Math.max(0, Math.floor((end - now) / 1000));
    return diff;
  }, [expiresAt]);

  const [timeRemaining, setTimeRemaining] = React.useState<number>(calculateRemaining);

  // 3. Efek Interval Timer & Auto-Submit Saat Waktu Habis
  React.useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateRemaining();
      setTimeRemaining(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        // Picu auto-submit saat waktu habis
        handleAutoSubmit();
      }
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- menambahkan handleAutoSubmit (tidak stabil) akan mereset interval timer tiap render
  }, [calculateRemaining]);

  // 4. Autosave Progresif Idempoten
  const saveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const persistAnswer = React.useCallback(
    async (questionId: string, selectedOptionId: string | null, isFlaggedReview: boolean) => {
      setSaveStatus("saving");

      try {
        const res = await saveAnswerAction(attemptId, questionId, selectedOptionId, isFlaggedReview);
        if (res.success) {
          setSaveStatus("saved");
          if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
          saveTimeoutRef.current = setTimeout(() => {
            setSaveStatus("idle");
          }, 2000);
        } else {
          if (res.isExpired) {
            handleAutoSubmit();
          } else {
            setSaveStatus("error");
          }
        }
      } catch (err) {
        console.error("Gagal menyimpan jawaban:", err);
        setSaveStatus("error");
        // Simpan offline ke localStorage sebagai backup darurat
        try {
          const offlineKey = `cpns_pending_answer_${attemptId}_${questionId}`;
          localStorage.setItem(
            offlineKey,
            JSON.stringify({ questionId, selectedOptionId, isFlaggedReview, time: Date.now() })
          );
        } catch {
          // Ignore local storage error
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handleAutoSubmit tidak stabil; menambahkannya membuat persistAnswer berubah tiap render
    [attemptId]
  );

  // 5. Handler Pilih Opsi Jawaban
  const handleSelectOption = (optionId: string) => {
    if (isSubmitting || timeRemaining <= 0) return;

    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    const currentAns = answers[currentQ.id];
    const newSelectedId = currentAns?.selectedOptionId === optionId ? null : optionId; // Bisa uncheck jika klik opsi sama
    const isFlagged = currentAns?.isFlaggedReview ?? false;

    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: {
        selectedOptionId: newSelectedId,
        isFlaggedReview: isFlagged,
      },
    }));

    // Simpan progresif ke server
    persistAnswer(currentQ.id, newSelectedId, isFlagged);
  };

  // 6. Handler Toggle Ragu-ragu
  const handleToggleFlagReview = () => {
    if (isSubmitting || timeRemaining <= 0) return;

    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    const currentAns = answers[currentQ.id];
    const newFlag = !(currentAns?.isFlaggedReview ?? false);
    const selectedId = currentAns?.selectedOptionId ?? null;

    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: {
        selectedOptionId: selectedId,
        isFlaggedReview: newFlag,
      },
    }));

    persistAnswer(currentQ.id, selectedId, newFlag);
  };

  // 7. Navigasi Soal
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // 8. Pintasan Keyboard (A11y & Akses Cepat CAT)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Abaikan jika modal sedang terbuka
      if (isSubmitDialogOpen || isSubmitting) return;

      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      const key = e.key.toUpperCase();

      // Tombol A, B, C, D, E untuk opsi
      if (["A", "B", "C", "D", "E"].includes(key)) {
        const option = currentQ.options.find((opt) => opt.label === key);
        if (option) {
          handleSelectOption(option.id);
        }
      } else if (key === "R") {
        // R untuk toggle ragu-ragu
        handleToggleFlagReview();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- menambah handler ke dependensi akan memasang ulang listener tiap render
  }, [currentIndex, isSubmitDialogOpen, isSubmitting, questions, answers]);

  // 9. Finalisasi Ujian (Manual & Auto-Submit)
  const handleConfirmSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await finalizeExamAttemptAction(attemptId);
      if (res.success && res.attemptId) {
        router.replace(`/dashboard/hasil/${res.attemptId}`);
      } else {
        alert(res.error || "Gagal memfinalisasi ujian. Silakan coba kembali.");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error("Gagal submit ujian:", err);
      alert("Terjadi kesalahan jaringan saat mengirim lembar jawaban.");
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = () => {
    setIsTimeoutAutoSubmit(true);
    setIsSubmitDialogOpen(true);
    handleConfirmSubmit();
  };

  // 10. Hitung Metrik untuk Dialog Konfirmasi
  let answeredCount = 0;
  let flaggedCount = 0;
  let unansweredCount = 0;

  questions.forEach((q) => {
    const ans = answers[q.id];
    if (ans?.isFlaggedReview) {
      flaggedCount++;
    } else if (ans?.selectedOptionId) {
      answeredCount++;
    } else {
      unansweredCount++;
    }
  });

  const currentQuestion = questions[currentIndex];

  if (!currentQuestion) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-300">
        Memuat butir soal...
      </div>
    );
  }

  const currentAns = answers[currentQuestion.id];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0B1120] text-slate-100">
      {/* 1. Top Header CAT */}
      <ExamHeader
        packageTitle={packageTitle}
        userName={userName}
        timeRemainingSeconds={timeRemaining}
        saveStatus={saveStatus}
        onOpenSubmitDialog={() => setIsSubmitDialogOpen(true)}
      />

      {/* 2. Workspace Ruang Ujian CAT BKN (2 Kolom) */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 overflow-hidden">
        {/* Kolom Kiri / Utama: Butir Soal (Lg: 8 kolom) */}
        <div className="lg:col-span-8 h-full overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700/80">
          <QuestionViewer
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            selectedOptionId={currentAns?.selectedOptionId ?? null}
            isFlaggedReview={currentAns?.isFlaggedReview ?? false}
            onSelectOption={handleSelectOption}
            onToggleFlagReview={handleToggleFlagReview}
            onPrev={handlePrev}
            onNext={handleNext}
            hasPrev={currentIndex > 0}
            hasNext={currentIndex < questions.length - 1}
          />
        </div>

        {/* Kolom Kanan: Peta Nomor Soal (Lg: 4 kolom) */}
        <div className="lg:col-span-4 h-full overflow-hidden">
          <QuestionNavigator
            questions={questions.map((q) => ({
              id: q.id,
              orderIndex: q.orderIndex,
              category: q.category,
            }))}
            currentIndex={currentIndex}
            answers={answers}
            onSelectIndex={(index) => setCurrentIndex(index)}
          />
        </div>
      </div>

      {/* 3. Modal Konfirmasi Penyerahan Ujian */}
      <ExamSubmitDialog
        isOpen={isSubmitDialogOpen}
        onClose={() => setIsSubmitDialogOpen(false)}
        onConfirmSubmit={handleConfirmSubmit}
        isSubmitting={isSubmitting}
        totalQuestions={questions.length}
        answeredCount={answeredCount}
        flaggedCount={flaggedCount}
        unansweredCount={unansweredCount}
        isTimeoutAutoSubmit={isTimeoutAutoSubmit}
      />
    </div>
  );
}
