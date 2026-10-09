import type { Metadata } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "Simulasi CAT CPNS SKD — Platform Latihan Resmi & Terukur",
  description:
    "Platform persiapan ujian Seleksi Kompetensi Dasar (SKD) CPNS berbasis Computer Assisted Test (CAT) dengan penilaian resmi TWK, TIU, dan TKP.",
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
