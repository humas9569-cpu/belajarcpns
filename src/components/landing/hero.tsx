"use client";

/**
 * LandingHero (HeroSkd): Hero motion graphic dan narasi otoritatif simulasi SKD CPNS.
 * Mengombinasikan 100% narasi, alur cerita 4-scene, dan visual showcase dari HeroSkd.
 *
 * Alur cerita (loop ~17 detik): masalah -> solusi -> bukti fitur -> hasil.
 * - Scene 0: Simulasi lain membocorkan kunci jawaban (LeakCard: network inspector)
 * - Scene 1: Di sini, kunci tidak pernah meninggalkan server (Zero-leak policy)
 * - Scene 2: Rasa ujian CAT, bukan kuis statis (110 soal resmi, server timer, TKP 1-5, collapsible review)
 * - Scene 3: Masuk ruang ujian dengan percaya diri (Siap passing grade, threshold bars, grafik progres)
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const C = {
  ink: "#1c1b18",
  mut: "#6b655a",
  ln: "#e3dac8",
  twk: "#c2452d",
  tiu: "#235e9c",
  tkp: "#2f7d5b",
  ragu: "#e9a21b",
};

const SCENES = [
  { ms: 3800, line: "Simulasi lain membocorkan kunci jawabannya.", tone: "text-[#c2452d]" },
  { ms: 3800, line: "Di sini, kunci tidak pernah meninggalkan server.", tone: "text-[#2f7d5b]" },
  { ms: 5400, line: "Rasa ujian CAT, bukan kuis statis.", tone: "text-[#1c1b18]" },
  { ms: 4600, line: "Masuk ruang ujian dengan percaya diri.", tone: "text-[#1c1b18]" },
];

const q = (s: string) => `"${s}"`;

function Kicker({ text, tone }: { text: string; tone: string }) {
  return (
    <p className={`font-serif text-[1.65rem] font-bold leading-[1.15] tracking-tight sm:text-[2rem] ${tone}`}>
      {text.split(" ").map((w, k) => (
        <motion.span
          key={k}
          className="mr-[.28em] inline-block"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: k * 0.07, duration: 0.4, ease: "easeOut" }}
        >
          {w}
        </motion.span>
      ))}
    </p>
  );
}

function LeakCard({ fixed }: { fixed: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="overflow-hidden rounded-2xl bg-[#1c1b18] text-[#f6f0e4] shadow-xl border border-white/10"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 text-[11px] text-white/60">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((d) => (
            <i key={d} className="size-2 rounded-full bg-white/25" />
          ))}
        </span>
        <span className="font-mono">Network / GET /api/exam/cmv0s.../questions</span>
      </div>
      <div className="px-4 py-4 font-mono text-[12.5px] leading-7 sm:text-[13px]">
        <div>{"{"}</div>
        <div className="pl-4">
          <span className="text-[#8fb7e8]">{q("soal")}</span>: 17,
        </div>
        <div className="pl-4">
          <span className="text-[#8fb7e8]">{q("opsi")}</span>: [{["A", "B", "C", "D", "E"].map(q).join(", ")}],
        </div>
        <div className="relative h-7 pl-4">
          <AnimatePresence mode="wait" initial={false}>
            {fixed ? (
              <motion.div key="ok" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                <span className="text-[#8fb7e8]">{q("kunci")}</span>: null <span className="text-[#7fd1a5]">{"// tetap di server (Zero-Leak)"}</span>
              </motion.div>
            ) : (
              <motion.div
                key="leak"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: [1, 0.55, 1], x: 0 }}
                transition={{ opacity: { repeat: Infinity, duration: 1.2 } }}
                exit={{ opacity: 0, x: 40 }}
                className="-ml-1 inline-block rounded bg-[#c2452d]/35 px-1.5 text-[#ffb4a6]"
              >
                {q("isCorrect")}: true, {q("jawaban")}: {q("C")}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div>{"}"}</div>
      </div>
      <div className="h-12 border-t border-white/10 px-4 pt-2.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={fixed ? "ok" : "bad"}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-sans text-xs sm:text-sm font-semibold ${
              fixed ? "bg-[#e5f1e9] text-[#1f5a40]" : "bg-[#fde3dc] text-[#9b2c18]"
            }`}
          >
            {fixed ? "✓ Aman: Tidak ada yang bisa diintip di DevTools" : "⚠ Kunci bocor di Network tab browser"}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Tile({ title, sub, delay, children }: { title: string; sub: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: "easeOut" }}
      className="flex flex-col rounded-2xl border border-[#e3dac8] bg-white p-3 shadow-2xs"
    >
      <div className="grid h-20 place-items-center">{children}</div>
      <p className="mt-2 text-[12.5px] font-semibold leading-tight text-[#1c1b18]">{title}</p>
      <p className="mt-1 text-[11px] leading-snug text-[#6b655a]">{sub}</p>
    </motion.div>
  );
}

function Features() {
  const seg = [
    { n: "TWK", v: 30, c: C.twk },
    { n: "TIU", v: 35, c: C.tiu },
    { n: "TKP", v: 45, c: C.tkp },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} className="space-y-4">
      <div>
        <p className="mb-2 text-[12.5px] font-semibold text-[#1c1b18]">110 soal sesuai komposisi resmi BKN</p>
        <div className="flex h-3 gap-1">
          {seg.map((s, k) => (
            <motion.div
              key={s.n}
              style={{ flex: s.v, background: s.c }}
              className="origin-left rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.15 + k * 0.2, duration: 0.5, ease: "easeOut" }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex gap-1 text-[11px] font-medium text-[#6b655a]">
          {seg.map((s) => (
            <span key={s.n} style={{ flex: s.v }}>
              {s.n} {s.v}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        <Tile title="Timer dijaga server" sub="Jam browser tidak berpengaruh" delay={0.5}>
          <div className="relative size-16">
            <svg viewBox="0 0 64 64" className="size-full -rotate-90">
              <circle cx="32" cy="32" r="27" fill="none" stroke={C.ln} strokeWidth="6" />
              <motion.circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke={C.ink}
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.72 }}
                transition={{ delay: 0.7, duration: 1.8, ease: "easeInOut" }}
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center font-mono text-[12px] font-bold tabular-nums text-[#1c1b18]">
              100:00
            </span>
          </div>
        </Tile>
        <Tile title="TKP skala 1 s.d. 5" sub="Bukan sekadar benar atau salah" delay={0.8}>
          <div className="flex h-20 items-end gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="flex h-full flex-col items-center justify-end gap-1">
                <motion.div
                  className="w-3.5 rounded-t"
                  style={{ background: n === 5 ? C.tkp : "#bcd8c9" }}
                  initial={{ height: 0 }}
                  animate={{ height: `${n * 18}%` }}
                  transition={{ delay: 1 + n * 0.1, duration: 0.45, ease: "easeOut" }}
                />
                <span className="text-[10px] font-semibold text-[#6b655a]">{n}</span>
              </div>
            ))}
          </div>
        </Tile>
        <Tile title="Pembahasan tertutup" sub="Terbuka saat Anda siap evaluasi" delay={1.1}>
          <div className="w-full space-y-1.5">
            <div className="h-3.5 rounded bg-[#e3dac8]" />
            <motion.div
              className="overflow-hidden rounded bg-[#e3dac8]"
              initial={{ height: 14 }}
              animate={{ height: 38 }}
              transition={{ delay: 2.4, duration: 0.5 }}
            >
              <motion.div
                className="m-1.5 h-1.5 w-3/4 rounded bg-[#1c1b18]/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8 }}
              />
              <motion.div
                className="mx-1.5 h-1.5 w-1/2 rounded bg-[#1c1b18]/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.9 }}
              />
            </motion.div>
            <div className="h-3.5 rounded bg-[#e3dac8]" />
          </div>
        </Tile>
      </div>
    </motion.div>
  );
}

function Result() {
  const dots = Array.from({ length: 12 }, (_, k) => (k * 30 * Math.PI) / 180);
  const bars = [
    { n: "TWK", v: 0.78, t: 62, c: C.twk, score: "105 / 150" },
    { n: "TIU", v: 0.88, t: 70, c: C.tiu, score: "140 / 175" },
    { n: "TKP", v: 0.84, t: 66, c: C.tkp, score: "195 / 225" },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }} className="space-y-4">
      <div className="flex items-center gap-5">
        <div className="relative size-[6.5rem] shrink-0">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90">
            <circle cx="60" cy="60" r="50" fill="none" stroke={C.ln} strokeWidth="10" />
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={C.tkp}
              strokeWidth="10"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 0.86 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto size-10">
            <motion.path
              d="M5 12.5l4.5 4.5L19 7.5"
              fill="none"
              stroke={C.tkp}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            />
          </svg>
          {dots.map((a, k) => (
            <motion.i
              key={k}
              className="absolute left-1/2 top-1/2 -ml-1 -mt-1 size-2 rounded-full"
              style={{ background: [C.twk, C.tiu, C.tkp, C.ragu][k % 4] }}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: Math.cos(a) * 80, y: Math.sin(a) * 80, opacity: [0, 1, 0] }}
              transition={{ delay: 1.5, duration: 0.9, ease: "easeOut" }}
            />
          ))}
        </div>
        <div className="min-w-0">
          <p className="font-serif text-2xl font-bold leading-tight text-[#1c1b18]">Siap passing grade</p>
          <p className="mt-1 text-[13px] text-[#6b655a]">TWK, TIU, dan TKP melewati ambang batas resmi BKN.</p>
          <motion.div
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#1c1b18] px-3.5 py-1 text-[12px] font-semibold text-[#f6f0e4]"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.2, type: "spring", stiffness: 300, damping: 14 }}
          >
            Total Skor: 440 (Lolos SKD)
          </motion.div>
        </div>
      </div>
      <div className="space-y-2">
        {bars.map((b, k) => (
          <div key={b.n} className="flex items-center gap-3 text-[12px] font-semibold text-[#1c1b18]">
            <span className="w-9 font-mono">{b.n}</span>
            <div className="relative h-2.5 flex-1 rounded-full bg-[#e3dac8]">
              <motion.div
                className="h-full origin-left rounded-full"
                style={{ background: b.c }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: b.v }}
                transition={{ delay: 0.4 + k * 0.15, duration: 0.8, ease: "easeOut" }}
              />
              <i className="absolute -bottom-1 -top-1 w-0.5 bg-[#1c1b18]" style={{ left: `${b.t}%` }} title="Ambang Batas" />
            </div>
            <span className="w-16 text-right font-mono text-[11px] text-[#6b655a]">{b.score}</span>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-1 flex justify-between text-[11px] text-[#6b655a]">
          <span>Progres Latihan Antar-Simulasi</span>
          <span>Analisis Akurat</span>
        </div>
        <svg viewBox="0 0 240 56" className="h-12 w-full" preserveAspectRatio="none">
          <motion.path
            d="M2 50C30 46 44 38 74 38S118 26 148 22S200 12 238 6"
            fill="none"
            stroke={C.ink}
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 1.8, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

export function LandingHero() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setTimeout(() => setI((n) => (n + 1) % SCENES.length), SCENES[i].ms);
    return () => clearTimeout(id);
  }, [i, inView, reduce]);

  const scene = reduce ? 2 : i;
  const group = scene < 2 ? 0 : scene;
  const facts = [
    "110 soal, 100 menit, komposisi resmi BKN",
    "Skor TKP berjenjang 1 sampai 5 poin",
    "Zero-Leak: Kunci jawaban aman di server",
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="mulai"
        aria-labelledby="hero-skd-title"
        className="relative overflow-hidden bg-[#f6f0e4] border-b border-[#e3dac8] px-5 py-12 text-[#1c1b18] sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* Kolom Kiri: Pesan Otoritatif & Value Proposition */}
          <motion.div
            initial="h"
            animate="s"
            variants={{ h: {}, s: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-4 font-semibold text-sm tracking-wide text-slate-800"
            >
              Simulasi SKD CPNS 2026{" "}
              <span className="block text-xs font-medium text-[#6b655a] uppercase tracking-wider">
                Latihan dengan standar otentik ujian CAT BKN
              </span>
            </motion.p>

            <motion.h1
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              id="hero-skd-title"
              className="mb-5 font-serif text-[2.2rem] font-bold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl lg:text-6xl text-[#1c1b18]"
            >
              Latihan SKD yang tidak membohongi Anda.
            </motion.h1>

            <motion.p
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-8 max-w-xl text-base sm:text-lg leading-relaxed text-[#4a453b]"
            >
              Kunci jawaban tak pernah sampai ke browser. Timer dijaga server. TKP dinilai berjenjang. Anda tahu persis di mana posisi Anda sebelum hari ujian.
            </motion.p>

            {/* CTA Buttons Terintegrasi */}
            <motion.div
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <Link
                href="/register"
                className="inline-flex min-h-13 items-center justify-center rounded-xl bg-[#1c1b18] px-7 text-base font-semibold text-[#f6f0e4] transition hover:bg-[#34322c] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#235e9c] shadow-md"
              >
                Mulai Simulasi Gratis
                <ArrowRight className="ml-2.5 h-4 w-4" />
              </Link>
              <a
                href="#kompetensi"
                className="text-sm font-medium text-[#1c1b18] underline decoration-1 underline-offset-4 hover:text-[#235e9c] transition-colors"
              >
                Lihat materi TWK, TIU, dan TKP
              </a>
            </motion.div>

            {/* Fakta Standar Resmi */}
            <motion.ul
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="grid gap-2.5 text-[14px] text-[#6b655a]"
            >
              {facts.map((f, k) => (
                <li key={f} className="relative pl-5 font-medium">
                  <i
                    className="absolute left-0 top-[.5em] size-2.5 rounded-[3px]"
                    style={{ background: [C.twk, C.tiu, C.tkp][k] }}
                  />
                  {f}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Kolom Kanan: 4-Scene Motion Graphic Showcase */}
          <div ref={ref}>
            <p className="sr-only">
              Animasi promosi: simulasi lain membocorkan kunci jawaban, sedangkan di sini kunci tetap di server. Fitur utama: 110 soal resmi, timer dijaga server, TKP berskala 1 sampai 5, pembahasan tertutup. Hasil akhirnya, Anda siap melewati passing grade.
            </p>
            <div
              aria-hidden="true"
              className="flex h-[29rem] flex-col gap-5 overflow-hidden rounded-3xl border border-[#e3dac8] bg-[#fffdf7] p-5 shadow-[0_30px_60px_-32px_rgba(60,40,10,.3)] sm:h-[31rem] sm:p-7"
            >
              {/* Scene Kicker Heading */}
              <div className="min-h-[4.4rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scene}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                  >
                    <Kicker text={SCENES[scene].line} tone={SCENES[scene].tone} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dynamic Scene Content */}
              <div className="relative flex-1">
                <AnimatePresence mode="wait">
                  <motion.div key={group} className="absolute inset-0" exit={{ opacity: 0 }}>
                    {group === 0 && <LeakCard fixed={scene === 1} />}
                    {group === 2 && <Features />}
                    {group === 3 && <Result />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Scene Progression Indicators */}
            <ol aria-hidden="true" className="mt-4 grid grid-cols-4 gap-2">
              {SCENES.map((s, k) => (
                <li key={k} className="h-1.5 overflow-hidden rounded-full bg-[#e3dac8]">
                  <motion.div
                    key={k === scene ? `a${scene}` : k < scene ? "d" : "w"}
                    className="h-full origin-left bg-[#1c1b18]"
                    initial={{ scaleX: k < scene ? 1 : 0 }}
                    animate={{ scaleX: k <= scene ? 1 : 0 }}
                    transition={
                      k === scene && !reduce
                        ? { duration: s.ms / 1000, ease: "linear" }
                        : { duration: 0 }
                    }
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default LandingHero;
