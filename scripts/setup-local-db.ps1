# ==============================================================
# CPNS SKD — Setup & Start Local PostgreSQL Database
# ==============================================================

$pgDir = "$env:USERPROFILE\scoop\apps\postgresql\current"
$pgData = "$pgDir\data"
$pgLog = "$pgDir\logfile"

if (-not (Test-Path "$pgDir\bin\pg_ctl.exe")) {
    Write-Error "PostgreSQL belum terpasang di Scoop."
    exit 1
}

# 1. Pastikan initdb sudah dijalankan jika data directory belum ada
if (-not (Test-Path "$pgData\pg_hba.conf")) {
    Write-Host "Menginisialisasi basis data PostgreSQL di $pgData..."
    & "$pgDir\bin\initdb.exe" -D "$pgData" -U postgres -E UTF8 --locale=C
}

# 2. Periksa status dan jalankan service PostgreSQL jika belum berjalan
Write-Host "Memeriksa status PostgreSQL..."
& "$pgDir\bin\pg_ctl.exe" status -D "$pgData"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Menjalankan PostgreSQL daemon..."
    & "$pgDir\bin\pg_ctl.exe" start -D "$pgData" -l "$pgLog"
    Start-Sleep -Seconds 3
}

# 3. Buat database cpns_db jika belum ada
Write-Host "Memeriksa database 'cpns_db'..."
$existingDbs = & "$pgDir\bin\psql.exe" -U postgres -lqt | Out-String
if ($existingDbs -notmatch "cpns_db") {
    Write-Host "Membuat basis data 'cpns_db'..."
    & "$pgDir\bin\createdb.exe" -U postgres cpns_db
    Write-Host "Basis data 'cpns_db' berhasil dibuat!"
} else {
    Write-Host "Basis data 'cpns_db' sudah tersedia."
}

# 4. Perbarui .env.local
$envFile = "e:\CPNS\.env.local"
if (Test-Path $envFile) {
    $content = Get-Content $envFile -Raw
    $content = $content -replace 'DATABASE_URL=".*?"', 'DATABASE_URL="postgresql://postgres@localhost:5432/cpns_db?schema=public"'
    $content = $content -replace 'DIRECT_URL=".*?"', 'DIRECT_URL="postgresql://postgres@localhost:5432/cpns_db?schema=public"'
    Set-Content -Path $envFile -Value $content -NoNewline
    Write-Host "File .env.local telah diperbarui ke koneksi PostgreSQL lokal!"
}
