@echo off
setlocal
cd /d "%~dp0"

title VALIDASA - local dev server

rem Keep the window open on any failure so the message can be read.
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js tidak ditemukan di PATH.
  echo Pasang Node.js dari https://nodejs.org lalu jalankan lagi file ini.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\next" (
  echo.
  echo Dependensi belum terpasang. Menjalankan npm install sekali...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install gagal. Periksa pesan di atas.
    echo.
    pause
    exit /b 1
  )
)

rem Free the port if an older dev server is still running.
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":3000 .*LISTENING"') do (
  echo Port 3000 sedang dipakai PID %%p, menghentikannya...
  taskkill /PID %%p /F >nul 2>nul
)

echo.
echo ================================================
echo  VALIDASA - http://localhost:3000
echo  Tutup jendela ini untuk mematikan server.
echo ================================================
echo.

rem Open the browser only once the server answers, so the first tab does not
rem land on a connection error while Turbopack is still starting.
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "$u='http://localhost:3000'; for($i=0;$i -lt 120;$i++){ try { if((Invoke-WebRequest $u -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200){ Start-Process $u; break } } catch { Start-Sleep -Milliseconds 500 } }"

call npm run dev
echo.
echo Server berhenti.
pause
