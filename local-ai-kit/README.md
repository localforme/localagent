# LOKAL AI-pakke (ingen internet, ingen admin-rettigheter)

## STEG 0 – Last ned de store filene (én gang, på en PC med internett)
De store filene er ikke i Git-repoet (for store for GitHub), så last dem ned
direkte fra kilde og legg i denne mappen (`local-ai-kit/`):

1. **llama.cpp (CPU-versjon)** – ~25 MB:
   https://github.com/ggml-org/llama.cpp/releases/download/b13171/llama-b13171-bin-win-cpu-x64.zip
2. **llama.cpp (Vulkan/iGPU-versjon, valgfritt men raskere)** – ~39 MB:
   https://github.com/ggml-org/llama.cpp/releases/download/b13171/llama-b13171-bin-win-vulkan-x64.zip
3. **Qwen2.5-1.5B-modell (anbefalt, støtter norsk)** – ~986 MB:
   https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf
   Alternativ: Llama-3.2-1B (~808 MB):
   https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct-GGUF/resolve/main/Llama-3.2-1B-Instruct-Q4_K_M.gguf
   (krever gratis HuggingFace-konto)

Hvis jobblaptopen faktisk har internettilgang til disse sidene, kan du laste
ned direkte der – ingen admin-rettigheter nødvendig.

---

Alt du trenger for å kjøre en AI-modell lokalt på laptopen din
(Intel Core 5 120U, 16 GB RAM, Intel iGPU, Windows).

Innholdet i denne mappen er **allerede nedlastet og klar til bruk** —
du kan kopiere hele mappen til en USB-stasjon og overføre den til
laptopen uten nedlasting der.

---

## Hva som finnes her

| Fil | Hva det er | Størrelse |
|---|---|---|
| `llama-b13171-bin-win-cpu-x64.zip` | llama.cpp – ferdigbygde Windows-programmer (CPU) | ~25 MB |
| `llama-b13171-bin-win-vulkan-x64.zip` | Samme, men med Intel iGPU-støtte (Vulkan) – raskere | ~39 MB |
| `qwen2.5-1.5b-instruct-q4_k_m.gguf` | Anbefalt modell: Qwen2.5 1.5B, god allround, støtter norsk | ~986 MB |
| `llama3.2-1b-instruct-q4_k_m.gguf` | Alternativ: Llama 3.2 1B, litt raskere | ~808 MB |
| `start.bat` | Dobbeltklikk for å starte AI-en (CPU) | – |
| `start-vulkan.bat` | Starte AI-en på Intel-graphic (raskere) | – |
| `chat.html` | Egnet chat-grensesnitt som virker selv fra `file://` | – |

Hvorfor dette og ikke Ollama/LM Studio?
- **Ollama** krever administratorrettigheter under installasjon på noen bedrifts-PC-er, og modellen lastes ned fra nettet.
- **LM Studio** er stort (~500 MB installerer) og vil ofte bli blokkert av bedriftens policy.
- **llama.cpp portable zip** = ingen installasjon, ingen registry-endringer, ingen admin-rettigheter. Bare pakk ut og kjør. Alt foregår lokalt; ingenting sendes til nettet.

---

## Slik gjør du (10 minutter)

### 1. Kopier mappen til laptopen
Kopier hele denne mappen til f.eks. `C:\brukernavn\LokalAI` eller skrivebordet ditt.
(Totalt ~2 GB.)

### 2. Pakk ut programmene
Høyreklikk `llama-b13171-bin-win-cpu-x64.zip` → **Alle filer → Trekk ut**
til samme mappe (så `llama-server.exe` havner sammen med `.gguf`-filene).

> Windows SmartScreen kan si «Windows beskyttet PC-en» → klikk
> **«Mer info»** → **«Kjør likevel»**. Dette er normalt for signatur-løse
> open source-programmer, og krever ikke admin.

### 3. Dobbeltklikk `start.bat`
- Et konsollvindu åpnes («Llama server lytter på http://127.0.0.1:8080»).
- Nettleseren åpner automatisk grensesnittet.
- Lukk konsollevinduet for å avslutte.

Alternativt: åpne `chat.html` direkte i nettleseren (dobbeltklikk) —
den kobler seg automatisk til serveren på port 8080.

### 4. (Valgfritt, raskere) Bruk Intel-graphic
Pakk i stedet ut `llama-b13171-bin-win-vulkan-x64.zip` (i en egen
undermappe, f.eks. `vulkan\`) og dobbeltklikk `start-vulkan.bat`.
Driveren din (32.0.101.7085) har Vulkan-støtte, så dette gir typisk
1,5–3× raskere svar. Hvis det kræsjer, bruk CPU-versjonen.

---

## Hva får du?

- **Nettgrensesnitt**: http://localhost:8080/ (llama.cpp har innebygd chat)
- **API (OpenAI-kompatibelt)**: `POST http://localhost:8080/v1/chat/completions`
  ```json
  { "model": "qwen", "messages": [{"role":"user","content":"Hei!"}] }
  ```
  Kan brukes av andre lokale programmer/editors.
- **Ytelse på din maskin**: ca. 8–15 ord/sekund med Qwen2.5-1.5B på CPU,
  mer med Vulkan. Hukommelse: ~1,5–2 GB brukt — trygt innenfor 16 GB.

## Tips & justeringer

- Ønsker du lengre samtiler/huskelengde: rediger `set CTX=4096` i
  `start.bat` (f.eks. `8192`). Mer minne brukes da.
- Flere/færre tråder: `set THREADS=6` (maskinen har 12 logiske
  prosessorer; 6–8 er et godt valg mens du jobber i bakgrunnen).
- Vil du prøve en kraftigere modell (anbefales kun om du tåler tregere
  svar): `Qwen2.5-3B-Instruct-Q4_K_M` (~2 GB) — nedlast fra
  https://huggingface.co/lmstudio-community/Qwen2.5-3B-Instruct-GGUF
  på en annen PC/USB hvis laptopen din ikke kan laste ned.
- Modellene er kvantiserte (Q4_K_M) = best kvalitet per MB.

## Personvern

Serveren binder kun til `127.0.0.1` (deg selv). Ingen data forlater
maskinen. Når `start.bat` er lukket, er alt slått av.
