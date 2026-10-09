# ADR-001: Pemilihan Next.js App Router sebagai Kerangka Full-Stack

* **Status**: Diterima
* **Tanggal**: 2026-10-09
* **Pengambil Keputusan**: Full-Stack Architecture Team

## Konteks & Masalah
Platform SaaS CPNS membutuhkan rendering cepat untuk landing page publik dan materi belajar (SEO/LCP), sekaligus interaktivitas kaya pada antarmuka ujian CAT dan dashboard peserta. Dibutuhkan juga batas keamanan yang ketat agar kunci jawaban ujian tidak bocor ke browser sebelum submit.

## Opsi yang Dipertimbangkan
1. Single Page Application (SPA React + Vite) dengan backend Express/NestJS terpisah.
2. Next.js App Router (Full-Stack Monolith terintegrasi).
3. Remix / React Router v7.

## Keputusan yang Diambil
Memilih **Next.js App Router** karena:
* Menghadirkan Server Components secara native, memungkinkan isolasi data rahasia (seperti kunci jawaban) di server tanpa pernah dikirim ke JavaScript bundle browser saat ujian berlangsung.
* Server Actions dan Route Handlers memungkinkan mutasi data terverifikasi Zod dengan integrasi sesi terpusat.
* Deployment terpadu satu pintu ke Vercel tanpa perlu mengelola dua server terpisah di free-tier.

## Konsekuensi
* **Positif**: Performa SSR tinggi, SEO optimal, keamanan kunci jawaban terjamin, tipe TypeScript bersambung dari query DB ke komponen.
* **Tantangan**: Pemisahan jelas antara Client Components (`'use client'`) dan Server Components harus dijaga ketat agar bundle size tetap minimal.
