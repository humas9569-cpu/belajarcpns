/**
 * Kelas bersama untuk kontrol di panel admin (tema tinta gelap).
 *
 * Komponen `src/components/ui/*` bertema terang dan dipakai juga oleh area
 * peserta, jadi tidak diubah; halaman admin menimpanya lewat `className`
 * dengan kelas di bawah ini agar semua halaman admin memakai tampilan yang sama.
 */

export const adminFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kertas-gelap-teks-2 focus-visible:ring-offset-2 focus-visible:ring-offset-kertas-gelap-latar";

/** Kartu/panel utama di atas latar halaman. */
export const adminCard = "rounded-2xl border border-white/10 bg-kertas-gelap-kartu";

/** Judul halaman (h1) dan subjudulnya. */
export const adminPageTitle = "text-2xl font-medium text-kertas-gelap-teks sm:text-3xl";
export const adminPageSubtitle = "mt-1 text-sm text-kertas-gelap-teks-2";

/** Judul bagian di dalam kartu (h2). */
export const adminSectionTitle = "text-base font-medium text-kertas-gelap-teks";

/** Input teks, textarea, dan select. Untuk `<Input>` cukup timpa lewat className. */
export const adminInput =
  "rounded-[10px] border border-white/10 bg-kertas-gelap-naik text-sm text-kertas-gelap-teks shadow-none placeholder:text-kertas-gelap-redup disabled:cursor-not-allowed disabled:opacity-50 " +
  adminFocus;

/** Label form. */
export const adminLabel = "text-sm text-kertas-gelap-teks-2";

/** Tombol utama: maksimal satu per tampilan. */
export const adminButtonPrimary =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-kertas-gelap-teks px-4 text-sm font-medium text-kertas-gelap transition-colors duration-150 hover:bg-white disabled:pointer-events-none disabled:opacity-50 " +
  adminFocus;

/** Tombol sekunder: bergaris tipis. */
export const adminButtonSecondary =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-transparent px-4 text-sm text-kertas-gelap-teks transition-colors duration-150 hover:bg-white/[0.04] disabled:pointer-events-none disabled:opacity-50 " +
  adminFocus;

/** Tombol tenang tanpa garis (aksi baris, ikon). */
export const adminButtonGhost =
  "inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-sm text-kertas-gelap-teks-2 transition-colors duration-150 hover:bg-white/[0.04] hover:text-kertas-gelap-teks disabled:pointer-events-none disabled:opacity-50 " +
  adminFocus;

/** Aksi merusak (hapus, arsipkan): teks diredam, latar hanya saat hover. */
export const adminButtonDanger =
  "inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-sm text-kertas-gelap-gagal transition-colors duration-150 hover:bg-kertas-gelap-gagal/10 disabled:pointer-events-none disabled:opacity-50 " +
  adminFocus;

/** Tabel: kepala sentence case kecil, baris bergaris pemisah. */
export const adminTable = "w-full text-left text-sm text-kertas-gelap-teks-2";
export const adminTh = "px-4 py-3 text-xs font-normal text-kertas-gelap-redup";
export const adminTr = "border-t border-white/[0.06] transition-colors duration-150 hover:bg-white/[0.02]";
export const adminTd = "px-4 py-3 align-top";

/** Isi `<DialogContent>`: timpa latar putih bawaan. */
export const adminDialog =
  "border-white/10 bg-kertas-gelap-kartu text-kertas-gelap-teks [&>button>svg]:text-kertas-gelap-teks-2";

/** Teks meta kecil (kode, waktu, hitungan): mono, redup. */
export const adminMeta = "font-mono text-xs tabular-nums text-kertas-gelap-redup";

/** Warna kotak penanda rumpun soal. */
export const familySwatch: Record<"TWK" | "TIU" | "TKP", string> = {
  TWK: "bg-kertas-twk",
  TIU: "bg-kertas-tiu",
  TKP: "bg-kertas-tkp",
};
