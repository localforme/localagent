@echo off
REM ============================================================
REM  LOKAL AI med Intel iGPU (Vulkan) - start-vulkan.bat
REM  Bruk denne hvis CPU-versjon (start.bat) er for treg.
REM  Krever: llama-bXXXX-bin-win-vulkan-x64.zip pakket ut i
REM  samme mappe som denne filen, pluss .gguf-modellene.
REM  Krever IKKE administratorrettigheter.
REM ============================================================
setlocal
cd /d "%~dp0"

set PORT=8080
set CTX=4096
set THREADS=8

set MODEL=
if exist qwen2.5-1.5b-instruct-q4_k_m.gguf set MODEL=qwen2.5-1.5b-instruct-q4_k_m.gguf
if "%MODEL%"=="" if exist llama3.2-1b-instruct-q4_k_m.gguf set MODEL=llama3.2-1b-instruct-q4_k_m.gguf
if "%MODEL%"=="" for %%f in (*.gguf) do set MODEL=%%f
if "%MODEL%"=="" (
  echo FEIL: Fant ingen .gguf-modellfil i denne mappen.
  pause
  exit /b 1
)

echo Starter lokal AI paa Intel iGPU (Vulkan) med: %MODEL%
echo Nettside: http://localhost:%PORT%/
start "" /b cmd /c "timeout /t 2 >nul & start http://localhost:%PORT%/"
llama-server.exe -m "%MODEL%" --host 127.0.0.1 --port %PORT% -c %CTX% -t %THREADS% --no-mmap -ngl 99

pause
