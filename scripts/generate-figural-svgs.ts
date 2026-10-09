import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "public", "assets", "soal");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// -------------------------------------------------------------
// SOAL 1: ANALOGI POLA TRANSFORMASI
// -------------------------------------------------------------
// Diagram Soal: Kotak A (Segitiga + Lingkaran Kuning) -> Kotak B (Segitiga Putar 90 + Lingkaran Pindah Bawah)
//              Kotak C (Kotak Oranye + Titik Biru) -> ?
const q1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 110" width="100%" height="100%">
  <rect width="420" height="110" fill="#0f172a" rx="8"/>
  <!-- Kotak 1 -->
  <g transform="translate(20, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="6"/>
    <polygon points="40,20 65,65 15,65" fill="#38bdf8"/>
    <circle cx="65" cy="25" r="7" fill="#fbbf24"/>
  </g>
  <!-- Panah 1 -->
  <path d="M 115 55 L 140 55 M 133 48 L 140 55 L 133 62" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Kotak 2: Rotasi 90 deg searah jarum jam -->
  <g transform="translate(155, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="6"/>
    <polygon points="65,40 20,65 20,15" fill="#38bdf8"/>
    <circle cx="65" cy="65" r="7" fill="#fbbf24"/>
  </g>
  <!-- Titik Dua Analogi -->
  <circle cx="255" cy="48" r="3.5" fill="#cbd5e1"/>
  <circle cx="255" cy="62" r="3.5" fill="#cbd5e1"/>
  <!-- Kotak 3 -->
  <g transform="translate(275, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" rx="6"/>
    <rect x="25" y="25" width="30" height="30" fill="#f59e0b"/>
    <circle cx="25" cy="25" r="6" fill="#38bdf8"/>
  </g>
  <!-- Panah Tanya -->
  <path d="M 370 55 L 395 55 M 388 48 L 395 55 L 388 62" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

const q1_opts = {
  a: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="30" y="30" width="30" height="30" fill="#f59e0b"/>
    <circle cx="30" cy="30" r="6" fill="#fbbf24"/>
  </svg>`,
  b: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="4"/>
    <!-- Rotasi 90 searah jarum jam: posisi titik pindah ke pojok kanan atas -->
    <rect x="30" y="30" width="30" height="30" fill="#f59e0b"/>
    <circle cx="60" cy="30" r="6" fill="#38bdf8"/>
  </svg>`,
  c: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="18" fill="#f59e0b"/>
    <circle cx="45" cy="45" r="6" fill="#38bdf8"/>
  </svg>`,
  d: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="45,25 65,65 25,65" fill="#f59e0b"/>
    <circle cx="65" cy="25" r="6" fill="#38bdf8"/>
  </svg>`,
  e: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="30" y="30" width="30" height="30" fill="#38bdf8"/>
    <circle cx="60" cy="60" r="6" fill="#f59e0b"/>
  </svg>`
};

// -------------------------------------------------------------
// SOAL 2: SERIAL / ROTASI POLA BERURUTAN
// -------------------------------------------------------------
// Urutan jarum jam berputar 45 derajat bertahap:
// Kotak 1: Jam 12 | Kotak 2: Jam 1:30 | Kotak 3: Jam 3 | Kotak 4: Jam 4:30 | ? -> Jam 6
const q2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 110" width="100%" height="100%">
  <rect width="460" height="110" fill="#0f172a" rx="8"/>
  <!-- Kotak 1 (Jam 12) -->
  <g transform="translate(15, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" rx="6"/>
    <circle cx="40" cy="40" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="40" y1="40" x2="40" y2="18" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="40" cy="18" r="4" fill="#fbbf24"/>
  </g>
  <!-- Kotak 2 (Jam 1.30 / 45 deg) -->
  <g transform="translate(105, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" rx="6"/>
    <circle cx="40" cy="40" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="40" y1="40" x2="56" y2="24" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="56" cy="24" r="4" fill="#fbbf24"/>
  </g>
  <!-- Kotak 3 (Jam 3 / 90 deg) -->
  <g transform="translate(195, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" rx="6"/>
    <circle cx="40" cy="40" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="40" y1="40" x2="62" y2="40" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="62" cy="40" r="4" fill="#fbbf24"/>
  </g>
  <!-- Kotak 4 (Jam 4.30 / 135 deg) -->
  <g transform="translate(285, 15)">
    <rect width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" rx="6"/>
    <circle cx="40" cy="40" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="40" y1="40" x2="56" y2="56" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="56" cy="56" r="4" fill="#fbbf24"/>
  </g>
  <!-- Kotak 5 (Tanda Tanya) -->
  <g transform="translate(375, 15)">
    <rect width="70" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4" rx="6"/>
    <text x="35" y="48" fill="#f59e0b" font-size="28" font-weight="bold" text-anchor="middle" dominant-baseline="middle">?</text>
  </g>
</svg>`;

const q2_opts = {
  a: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="45" y1="45" x2="23" y2="45" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="23" cy="45" r="4" fill="#fbbf24"/>
  </svg>`,
  b: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="45" y1="45" x2="29" y2="61" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="29" cy="61" r="4" fill="#fbbf24"/>
  </svg>`,
  c: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <!-- Jam 6 / 180 derajat (KUNCI BENAR) -->
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="4"/>
    <circle cx="45" cy="45" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="45" y1="45" x2="45" y2="67" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="45" cy="67" r="4" fill="#fbbf24"/>
  </svg>`,
  d: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="45" y1="45" x2="45" y2="23" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="45" cy="23" r="4" fill="#fbbf24"/>
  </svg>`,
  e: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="26" fill="none" stroke="#64748b" stroke-width="2"/>
    <line x1="45" y1="45" x2="61" y2="29" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="61" cy="29" r="4" fill="#fbbf24"/>
  </svg>`
};

// -------------------------------------------------------------
// SOAL 3: KETIDAKSAMAAN POLA (Cari Gambar yang Berbeda)
// -------------------------------------------------------------
// Pola: Jumlah sisi poligon luar sama dengan jumlah titik di dalam poligon.
// A: Segitiga (3 sisi) -> 3 titik
// B: Persegi (4 sisi) -> 4 titik
// C: Segilima (5 sisi) -> 5 titik
// D: Segienam (6 sisi) -> 6 titik
// E: Segi delapan (8 sisi) -> HANYA 5 titik (KUNCI BENAR - TIDAK SESUAI POLA)
const q3_opts = {
  a: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="45,20 70,68 20,68" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="45" cy="38" r="3.5" fill="#fbbf24"/>
    <circle cx="36" cy="56" r="3.5" fill="#fbbf24"/>
    <circle cx="54" cy="56" r="3.5" fill="#fbbf24"/>
  </svg>`,
  b: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="22" y="22" width="46" height="46" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="34" cy="34" r="3.5" fill="#fbbf24"/>
    <circle cx="56" cy="34" r="3.5" fill="#fbbf24"/>
    <circle cx="34" cy="56" r="3.5" fill="#fbbf24"/>
    <circle cx="56" cy="56" r="3.5" fill="#fbbf24"/>
  </svg>`,
  c: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="45,18 72,38 62,70 28,70 18,38" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="45" cy="32" r="3" fill="#fbbf24"/>
    <circle cx="32" cy="45" r="3" fill="#fbbf24"/>
    <circle cx="58" cy="45" r="3" fill="#fbbf24"/>
    <circle cx="36" cy="60" r="3" fill="#fbbf24"/>
    <circle cx="54" cy="60" r="3" fill="#fbbf24"/>
  </svg>`,
  d: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <!-- Segienam (6 sisi, 6 titik) -->
    <polygon points="45,18 69,32 69,58 45,72 21,58 21,32" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="45" cy="30" r="3" fill="#fbbf24"/>
    <circle cx="33" cy="40" r="3" fill="#fbbf24"/>
    <circle cx="57" cy="40" r="3" fill="#fbbf24"/>
    <circle cx="33" cy="52" r="3" fill="#fbbf24"/>
    <circle cx="57" cy="52" r="3" fill="#fbbf24"/>
    <circle cx="45" cy="62" r="3" fill="#fbbf24"/>
  </svg>`,
  e: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <!-- Segi delapan (8 sisi) tapi hanya punya 4 titik (ANOMALI / KUNCI) -->
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#f43f5e" stroke-width="2" rx="4"/>
    <polygon points="33,18 57,18 72,33 72,57 57,72 33,72 18,57 18,33" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="35" cy="35" r="3.5" fill="#fbbf24"/>
    <circle cx="55" cy="35" r="3.5" fill="#fbbf24"/>
    <circle cx="35" cy="55" r="3.5" fill="#fbbf24"/>
    <circle cx="55" cy="55" r="3.5" fill="#fbbf24"/>
  </svg>`
};

// -------------------------------------------------------------
// SOAL 4: MATRIKS 9 KOTAK (3x3 Grid)
// -------------------------------------------------------------
const q4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="100%" height="100%">
  <rect width="240" height="240" fill="#0f172a" rx="10"/>
  <!-- Baris 1: Bulat -> Segitiga -> Kotak (Semua Bergaris 1) -->
  <g transform="translate(15, 15)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="30" cy="30" r="18" fill="none" stroke="#38bdf8" stroke-width="2"/>
  </g>
  <g transform="translate(90, 15)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="30,15 48,45 12,45" fill="none" stroke="#38bdf8" stroke-width="2"/>
  </g>
  <g transform="translate(165, 15)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="16" y="16" width="28" height="28" fill="none" stroke="#38bdf8" stroke-width="2"/>
  </g>

  <!-- Baris 2: Kotak -> Bulat -> Segitiga (Semua Arsiran Penuh) -->
  <g transform="translate(15, 90)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="16" y="16" width="28" height="28" fill="#38bdf8"/>
  </g>
  <g transform="translate(90, 90)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="30" cy="30" r="18" fill="#38bdf8"/>
  </g>
  <g transform="translate(165, 90)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="30,15 48,45 12,45" fill="#38bdf8"/>
  </g>

  <!-- Baris 3: Segitiga Silang -> Kotak Silang -> ? (Bulat Silang) -->
  <g transform="translate(15, 165)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="30,15 48,45 12,45" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <line x1="20" y1="25" x2="40" y2="45" stroke="#fbbf24" stroke-width="2"/>
    <line x1="40" y1="25" x2="20" y2="45" stroke="#fbbf24" stroke-width="2"/>
  </g>
  <g transform="translate(90, 165)">
    <rect width="60" height="60" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="16" y="16" width="28" height="28" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <line x1="20" y1="20" x2="40" y2="40" stroke="#fbbf24" stroke-width="2"/>
    <line x1="40" y1="20" x2="20" y2="40" stroke="#fbbf24" stroke-width="2"/>
  </g>
  <g transform="translate(165, 165)">
    <rect width="60" height="60" fill="#1e293b" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4" rx="4"/>
    <text x="30" y="38" fill="#f59e0b" font-size="24" font-weight="bold" text-anchor="middle" dominant-baseline="middle">?</text>
  </g>
</svg>`;

const q4_opts = {
  a: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <circle cx="45" cy="45" r="20" fill="#38bdf8"/>
  </svg>`,
  b: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <rect x="25" y="25" width="40" height="40" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
    <line x1="30" y1="30" x2="60" y2="60" stroke="#fbbf24" stroke-width="2.5"/>
  </svg>`,
  c: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="45,20 70,68 20,68" fill="#fbbf24"/>
  </svg>`,
  d: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <!-- Lingkaran Silang Kuning (KUNCI BENAR) -->
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="4"/>
    <circle cx="45" cy="45" r="24" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
    <line x1="30" y1="30" x2="60" y2="60" stroke="#fbbf24" stroke-width="2.5"/>
    <line x1="60" y1="30" x2="30" y2="60" stroke="#fbbf24" stroke-width="2.5"/>
  </svg>`,
  e: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="100%" height="100%">
    <rect width="90" height="90" fill="#0f172a" rx="6"/>
    <rect x="5" y="5" width="80" height="80" fill="#1e293b" stroke="#64748b" stroke-width="1.5" rx="4"/>
    <polygon points="45,20 70,68 20,68" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  </svg>`
};

// Write files
fs.writeFileSync(path.join(dir, "figural-analogi-01.svg"), q1);
fs.writeFileSync(path.join(dir, "figural-analogi-01-opt-a.svg"), q1_opts.a);
fs.writeFileSync(path.join(dir, "figural-analogi-01-opt-b.svg"), q1_opts.b);
fs.writeFileSync(path.join(dir, "figural-analogi-01-opt-c.svg"), q1_opts.c);
fs.writeFileSync(path.join(dir, "figural-analogi-01-opt-d.svg"), q1_opts.d);
fs.writeFileSync(path.join(dir, "figural-analogi-01-opt-e.svg"), q1_opts.e);

fs.writeFileSync(path.join(dir, "figural-serial-02.svg"), q2);
fs.writeFileSync(path.join(dir, "figural-serial-02-opt-a.svg"), q2_opts.a);
fs.writeFileSync(path.join(dir, "figural-serial-02-opt-b.svg"), q2_opts.b);
fs.writeFileSync(path.join(dir, "figural-serial-02-opt-c.svg"), q2_opts.c);
fs.writeFileSync(path.join(dir, "figural-serial-02-opt-d.svg"), q2_opts.d);
fs.writeFileSync(path.join(dir, "figural-serial-02-opt-e.svg"), q2_opts.e);

fs.writeFileSync(path.join(dir, "figural-odd-03-opt-a.svg"), q3_opts.a);
fs.writeFileSync(path.join(dir, "figural-odd-03-opt-b.svg"), q3_opts.b);
fs.writeFileSync(path.join(dir, "figural-odd-03-opt-c.svg"), q3_opts.c);
fs.writeFileSync(path.join(dir, "figural-odd-03-opt-d.svg"), q3_opts.d);
fs.writeFileSync(path.join(dir, "figural-odd-03-opt-e.svg"), q3_opts.e);

fs.writeFileSync(path.join(dir, "figural-matrix-04.svg"), q4);
fs.writeFileSync(path.join(dir, "figural-matrix-04-opt-a.svg"), q4_opts.a);
fs.writeFileSync(path.join(dir, "figural-matrix-04-opt-b.svg"), q4_opts.b);
fs.writeFileSync(path.join(dir, "figural-matrix-04-opt-c.svg"), q4_opts.c);
fs.writeFileSync(path.join(dir, "figural-matrix-04-opt-d.svg"), q4_opts.d);
fs.writeFileSync(path.join(dir, "figural-matrix-04-opt-e.svg"), q4_opts.e);

console.log("SVG Figural assets successfully generated!");
