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
import { AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";

const C = {
  ink: "#1c1b18",
  mut: "#6b655a",
  ln: "#e3dac8",
  twk: "#c2452d",
  tiu: "#235e9c",
  tkp: "#2f7d5b",
};

const SCENES = [
  { ms: 3800, line: "Simulasi lain membocorkan kunci jawabannya", tone: "text-kertas-twk" },
  { ms: 3800, line: "Di sini, kunci tidak pernah meninggalkan server", tone: "text-kertas-tkp" },
  { ms: 5400, line: "Rasa ujian CAT, bukan kuis statis", tone: "text-kertas-tinta" },
  { ms: 4600, line: "Masuk ruang ujian dengan percaya diri", tone: "text-kertas-tinta" },
];

const q = (s: string) => `"${s}"`;

function Kicker({ text, tone }: { text: string; tone: string }) {
  return (
    <p className={`font-serif text-[1.75rem] font-medium leading-[1.15] tracking-[-0.01em] sm:text-[2rem] ${tone}`}>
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
                animate={{ opacity: 1, x: 0 }}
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
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1 font-sans text-xs font-medium sm:text-sm ${
              fixed ? "bg-[#e5f1e9] text-[#1f5a40]" : "bg-[#fde3dc] text-[#9b2c18]"
            }`}
          >
            {fixed ? <ShieldCheck className="size-4" strokeWidth={1.5} /> : <AlertTriangle className="size-4" strokeWidth={1.5} />}
            {fixed ? "Tidak ada kunci yang bisa diintip di DevTools" : "Kunci terlihat di tab Network browser"}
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
      className="flex flex-col rounded-xl border border-kertas-garis bg-white p-3"
    >
      <div className="grid h-20 place-items-center">{children}</div>
      <p className="mt-2 text-[13px] font-medium leading-tight text-kertas-tinta">{title}</p>
      <p className="mt-1 text-xs leading-snug text-kertas-redup">{sub}</p>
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
        <p className="mb-2 text-[13px] font-medium text-kertas-tinta">110 soal: 30 TWK, 35 TIU, 45 TKP</p>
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
            <span className="absolute inset-0 grid place-items-center font-mono text-xs font-medium tabular-nums text-kertas-tinta">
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
                <span className="font-mono text-[11px] text-kertas-redup">{n}</span>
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
        </div>
        <div className="min-w-0">
          <p className="font-serif text-2xl font-medium leading-tight text-kertas-tinta">Siap passing grade</p>
          <p className="mt-1 text-[13px] text-kertas-redup">TWK, TIU, dan TKP di atas ambang batas</p>
          <motion.div
            className="mt-3 inline-flex items-center rounded-md bg-kertas-tinta px-3 py-1 font-mono text-xs tabular-nums text-kertas"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Total skor 440
          </motion.div>
        </div>
      </div>
      <div className="space-y-2">
        {bars.map((b, k) => (
          <div key={b.n} className="flex items-center gap-3 text-xs font-medium text-kertas-tinta">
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
            <span className="w-16 text-right font-mono text-[11px] tabular-nums text-kertas-redup">{b.score}</span>
          </div>
        ))}
      </div>
      <div>
        <p className="mb-1 text-[11px] text-kertas-redup">Progres antar-simulasi</p>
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
    "110 soal dalam 100 menit: 30 TWK, 35 TIU, 45 TKP",
    "Skor TKP berjenjang 1 sampai 5 poin",
    "Kunci jawaban tetap di server selama ujian",
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="mulai"
        aria-labelledby="hero-skd-title"
        className="relative overflow-hidden border-b border-kertas-garis bg-kertas px-5 py-16 text-kertas-tinta sm:px-10 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          {/* Kolom kiri: pesan utama */}
          <motion.div
            initial="h"
            animate="s"
            variants={{ h: {}, s: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.p
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-4 text-sm font-medium text-kertas-redup"
            >
              Simulasi SKD CPNS 2026
            </motion.p>

            <motion.h1
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              id="hero-skd-title"
              className="mb-6 font-serif text-[2.5rem] font-medium leading-[1.06] tracking-[-0.02em] text-kertas-tinta [text-wrap:balance] sm:text-5xl lg:text-[4rem] lg:tracking-[-0.03em]"
            >
              Latihan SKD yang tidak membohongi Anda
            </motion.h1>

            <motion.p
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-8 max-w-[36rem] text-base leading-relaxed text-kertas-tinta-2 sm:text-lg"
            >
              Kunci jawaban tak pernah sampai ke browser. Timer dijaga server. TKP dinilai berjenjang. Anda tahu persis di mana posisi Anda sebelum hari ujian.
            </motion.p>

            {/* CTA Buttons Terintegrasi */}
            <motion.div
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-[10px] bg-kertas-tinta px-6 text-base font-medium text-kertas transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#34322c] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kertas-tiu"
              >
                Mulai simulasi gratis
                <ArrowRight className="ml-2 size-4" strokeWidth={1.5} />
              </Link>
              <a
                href="#kompetensi"
                className="text-sm font-medium text-kertas-tinta underline decoration-1 underline-offset-4 transition-colors hover:text-kertas-tiu"
              >
                Lihat materi TWK, TIU, dan TKP
              </a>
            </motion.div>

            {/* Fakta Standar Resmi */}
            <motion.ul
              variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
              className="grid gap-3 text-sm text-kertas-redup"
            >
              {facts.map((f, k) => (
                <li key={f} className="relative pl-5">
                  <i
                    className="absolute left-0 top-[0.4em] size-2.5 rounded-[3px]"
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
              className="flex h-[29rem] flex-col gap-5 overflow-hidden rounded-[20px] border border-kertas-garis bg-kertas-kartu p-5 shadow-[0_8px_24px_rgba(60,40,10,0.06)] sm:h-[31rem] sm:p-7"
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
                <li key={k} className="h-1 overflow-hidden rounded-full bg-kertas-garis">
                  <motion.div
                    key={k === scene ? `a${scene}` : k < scene ? "d" : "w"}
                    className="h-full origin-left bg-kertas-tinta"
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
