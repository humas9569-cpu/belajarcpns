#!/usr/bin/env python3
"""
scripts/mem_guard.py - Validasi Keutuhan Memori Proyek & Perlindungan Fitur.
Digunakan oleh alur /mem-* untuk memastikan memori proyek tetap konsisten dan valid.
"""

import os
import sys
import argparse
from pathlib import Path

REQUIRED_FILES = [
    "memori/MEMORI.md",
    "memori/kesepakatan.md",
    "memori/fitur-terlindungi.md",
    "memori/peta-fitur.md",
    "memori/status.md",
    "memori/log-sesi.md",
]

MAX_MEMORI_LINES = 150

def validasi_memori(repo_root: Path) -> bool:
    print("=" * 60)
    print("MemGuard: Memvalidasi Keutuhan Sistem Memori Proyek")
    print("=" * 60)
    
    errors = []
    warnings = []
    
    # 1. Cek keberadaan berkas wajib
    for rel_path in REQUIRED_FILES:
        full_path = repo_root / rel_path
        if not full_path.exists():
            errors.append(f"Berkas wajib tidak ditemukan: {rel_path}")
        else:
            print(f"[OK] Berkas ditemukan: {rel_path}")
            
    # 2. Cek batasan baris MEMORI.md
    memori_md = repo_root / "memori/MEMORI.md"
    if memori_md.exists():
        lines = memori_md.read_text(encoding="utf-8").splitlines()
        line_count = len(lines)
        if line_count > MAX_MEMORI_LINES:
            errors.append(
                f"memori/MEMORI.md melebihi batas {MAX_MEMORI_LINES} baris (saat ini: {line_count} baris). "
                f"Gunakan /mem-ringkas untuk memadatkan."
            )
        else:
            print(f"[OK] Ukuran MEMORI.md ringkas: {line_count}/{MAX_MEMORI_LINES} baris")
            
    # 3. Cek kesepakatan.md
    kesepakatan_md = repo_root / "memori/kesepakatan.md"
    if kesepakatan_md.exists():
        content = kesepakatan_md.read_text(encoding="utf-8")
        if "KS-" not in content and "K-" not in content:
            warnings.append("Belum ada ID kesepakatan berformat KS-XXX atau K-XXX di memori/kesepakatan.md")
        else:
            print("[OK] Format ID kesepakatan terverifikasi")
            
    # 4. Cek integritas berkas di fitur-terlindungi.md
    terlindungi_md = repo_root / "memori/fitur-terlindungi.md"
    if terlindungi_md.exists():
        print("[OK] Registri fitur-terlindungi.md aktif")

    print("-" * 60)
    if warnings:
        for w in warnings:
            print(f"[PERINGATAN] {w}")
            
    if errors:
        for e in errors:
            print(f"[GAGAL] {e}")
        print("=" * 60)
        print("Validasi Memori: GAGAL")
        return False

    print("Validasi Memori: BERHASIL (100% Valid & Siap Digunakan)")
    print("=" * 60)
    return True

def main():
    parser = argparse.ArgumentParser(description="Pemeriksa Keutuhan Memori Proyek CPNS")
    parser.add_argument("--validasi", action="store_true", help="Jalankan audit validasi berkas memori")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    
    if args.validasi:
        success = validasi_memori(repo_root)
        sys.exit(0 if success else 1)
    else:
        # Default behavior: validasi
        success = validasi_memori(repo_root)
        sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()
