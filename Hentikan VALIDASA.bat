@echo off
setlocal enabledelayedexpansion
title VALIDASA - hentikan server

echo Menghentikan server di port 3000...
set found=0
set last=
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":3000 .*LISTENING"') do (
  if not "%%p"=="!last!" (
    set last=%%p
    echo   PID %%p dihentikan.
    taskkill /PID %%p /F >nul 2>nul
    set found=1
  )
)

if "!found!"=="0" (
  echo   Tidak ada server yang berjalan di port 3000.
) else (
  echo Selesai.
)

echo.
pause
