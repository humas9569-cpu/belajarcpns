import type { Metadata } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "Simulasi SKD CPNS — latihan CAT 110 soal dengan timer di server",
  description:
    "Latihan Seleksi Kompetensi Dasar (SKD) CPNS berbasis CAT: 30 TWK, 35 TIU, dan 45 TKP dalam 100 menit, TKP berbobot 1 sampai 5, kunci jawaban tetap di server.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
