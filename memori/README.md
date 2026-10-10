# Pusat Memori Proyek — CPNS SKD Simulation SaaS Platform

Dokumen ini merupakan gerbang utama sistem memori proyek yang diindeks dan dianalisis menggunakan **CodeGraph MCP**. Memori ini berfungsi sebagai *source of truth* permanen agar seluruh agen AI dan pengembang memahami arsitektur, kesepakatan, fitur terlindungi, dan status terkini tanpa degradasi konteks.

---

## 📂 Struktur Berkas Memori

| Berkas | Deskripsi | Status |
| :--- | :--- | :--- |
| [peta-fitur.md](file:///e:/CPNS/memori/peta-fitur.md) | Pemetaan struktur kode, rute, handler, model DB, dan ketergantungan graf (CodeGraph) | Aktif |
| [kesepakatan.md](file:///e:/CPNS/memori/kesepakatan.md) | Daftar kesepakatan arsitektur & batasan absolut (Hard Constraints) | Terkunci |
| [fitur-terlindungi.md](file:///e:/CPNS/memori/fitur-terlindungi.md) | Daftar fitur terlindungi (Tingkat Terkunci & Jaga) beserta penjaganya | Terkunci |
| [status.md](file:///e:/CPNS/memori/status.md) | Status eksekusi fitur, deployment produksi, dan commit terakhir | Diperbarui |
| [log.md](file:///e:/CPNS/memori/log.md) | Log kronologis keputusan teknis dan evolusi sistem | Berkelanjutan |

---

## 📌 Aturan Penggunaan Memori bagi Agen AI

1. **Wajib Baca Sebelum Bertindak**: Sebelum membuat fitur, memodifikasi kode, atau merespons permintaan refactoring, agen wajib memeriksa [kesepakatan.md](file:///e:/CPNS/memori/kesepakatan.md) dan [fitur-terlindungi.md](file:///e:/CPNS/memori/fitur-terlindungi.md).
2. **Dilarang Regresi**: Fitur yang berstatus **Terkunci** di [fitur-terlindungi.md](file:///e:/CPNS/memori/fitur-terlindungi.md) tidak boleh diubah atau dihapus perilakunya tanpa izin eksplisit dari pengguna.
3. **Sinkronisasi Pasca Perubahan**: Setiap penambahan fitur atau perbaikan performa harus dicatat di [status.md](file:///e:/CPNS/memori/status.md) dan [log.md](file:///e:/CPNS/memori/log.md), serta disinkronkan ke [tasks.md](file:///e:/CPNS/tasks.md).
4. **Verifikasi CodeGraph**: Perubahan dependensi dan relasi antar komponen dapat diverifikasi kembali dengan `codegraph orient` atau `codegraph hotspots`.
