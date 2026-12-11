@echo off
REM ============================================================
REM  LOKAL AI - start.bat  (krever IKKE administratorrettigheter)
REM  Plasser denne filen i samme mappe som llama-server.exe
REM  og .gguf-modellfilene. Dobbeltklikk for a starte.
REM ============================================================
setlocal
cd /d "%~dp0"

REM ---- Sett variabler (endre her hvis onsket) ----
set PORT=8080
set CTX=4096
set THREADS=8

REM ---- Finn en modellfil i mappen ----
set MODEL=
if exist qwen2.5-1.5b-instruct-q4_k_m.gguf set MODEL=qwen2.5-1.5b-instruct-q4_k_m.gguf
if "%MODEL%"=="" if exist llama3.2-1b-instruct-q4_k_m.gguf set MODEL=llama3.2-1b-instruct-q4_k_m.gguf
if "%MODEL%"=="" for %%f in (*.gguf) do set MODEL=%%f
if "%MODEL%"=="" (
  echo FEIL: Fant ingen .gguf-modellfil i denne mappen.
  echo Last ned en modell f.eks. til denne mappen, prov igjen.
  pause
  exit /b 1
)

echo ============================================================
echo  Starter lokal AI med modellen: %MODEL%
echo  Nettside:   http://localhost:%PORT%/
echo  API-endepunkt: http://localhost:%PORT%/v1/chat/completions
echo  Avbryt med Ctrl+C eller lukn dette vinduet.
echo ============================================================

REM --no-mmap er viktig pa NVMe-SSD med begrenset diskplass
start "" /b cmd /c "timeout /t 2 >nul & start http://localhost:%PORT%/"
llama-server.exe -m "%MODEL%" --host 127.0.0.1 --port %PORT% -c %CTX% -t %THREADS% --no-mmap

pause
