// Komposisi paket SKD ditetapkan sebagai konstanta bersama, bukan kolom basis data.
// KS-013 menghendaki komposisi per paket; kolom DB baru ditambahkan bersama baseline
// migrasi berikutnya agar skema tidak berubah tanpa migrasi yang kompatibel.
export const DEFAULT_PACKAGE_COMPOSITION = { TWK: 30, TIU: 35, TKP: 45 } as const;

export type PackageComposition = Record<"TWK" | "TIU" | "TKP", number>;

// Urutan baku bagian ujian SKD; dipakai untuk menyimpan dan menampilkan soal.
export const CATEGORY_ORDER = ["TWK", "TIU", "TKP"] as const;
