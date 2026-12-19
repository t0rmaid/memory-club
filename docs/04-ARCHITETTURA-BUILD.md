# Architettura e build

## Stack

- **Vite + TypeScript vanilla** (niente React: flip 3D, canvas particelle e stato partita sono più semplici senza re-render).
- CSS modulare per schermata; Canvas 2D per particelle; WebAudio per suoni sintetizzati.
- **Capacitor** per avvolgere la web app in Android. App ID: `com.memorycoppie.app`, nome: “Memory delle Coppie” (`capacitor.config.ts`).
- Vite `base: './'` per funzionare dentro la WebView.

## Mappa dei file

```text
index.html
capacitor.config.ts
vite.config.ts / tsconfig.json / package.json
src/
  main.ts                  bootstrap: settings + Feedback + createApp
  style.css                base + Home legacy (hero/volpe, alcuni stili vecchi non più usati)
  styles/
    game-screen.css        schermata di gioco premium + win overlay + switcher + keyframes carte
    home-screen.css        Home premium/mascotte + fasce difficoltà + area genitori
  ui/app.ts                tutta la UI: Home, partita, overlay vittoria, area genitori, icone SVG
  lib/
    types.ts               Settings, GameRecord, Theme, CardFigure, SceneThemeId
    themes.ts              set figure: tier 1/tier 2, gruppi di somiglianza, tinte
    figure-art.ts          SVG inline per ogni figura (chiavi = id figura)
    deck.ts                budget errori, stelle, shuffle/ selezione mazzo, forma griglia
    storage.ts             load/save settings, storico (max 50), clearProgress
    feedback.ts            audio (tone + flip fruscìo), vibrazione, particelle canvas
  assets/mascotte.webp     mascotte ottimizzata (vedi sotto)
android/                   progetto Capacitor nativo (gradle)
mockups/                   screenshot verifiche
scratch/art-ideas/         reference visive + mascotte originale (NON copiare asset)
docs/                      questi documenti
```

Nota: in `style.css` restano classi legacy della prima Home (`.hero`, `.theme-button`, `.mode-button`, `.size-dots`, `.home-note`…). Oggi la Home usa `mascot-stage` e `difficulty-*`. Pulizia rimandata (vedi TODO): non rimuovere alla cieca senza uno screenshot di controllo.

## Mascotte

- Sorgente fornita: `scratch/art-ideas/mascotte1.png` (1728×2304, già con **trasparenza** — pixel angolari alfa 0; nessuno scontorno necessario).
- Asset app: `src/assets/mascotte.webp` (909×1200, ~160 KB), generato ritagliando il bbox del contenuto (+16 px) e ridimensionando a altezza 1200, qualità 82.
- Regolazione rapida se serve rigenerarla (serve Pillow): aprire il PNG, `convert('RGBA')`, crop bbox, resize LANCZOS, salvare WEBP. L’originale resta intatto in `scratch/`.

## Figure SVG

- Un record per figura in `src/lib/figure-art.ts` (`FIGURE_ART[id]`), viewBox 120×120.
- Ogni `CardFigure` in `themes.ts` ha: `art` (SVG), `tint` (colore di fondo faccia), `tier` (1 = base ≤36, 2 = extra Super), `group` (somiglianza da evitare in coppia nella stessa partita).
- Per aggiungere una figura: disegna lo SVG in `figure-art.ts`, aggiungi la riga in `themes.ts` con tier/group/tint coerenti. Niente emoji sulle carte.

## Feedback (`src/lib/feedback.ts`)

- `flip()`: rumore bianco in buffer + bandpass con sweep (820→2500→1100 Hz) ≈ fruscìo carta; `playbackRate` casuale 0,92–1,16 per variazione.
- `match(combo)`: due toni, altezza crescente con la combo; `wrong()`: toni bassi; `win()`: arpeggio.
- Particelle: ambientali (colore per tema scena, conteggio ridotto se effetti “reduced”), `burst()` su match, `shockwave()` con raggio proporzionato alla carta, `rain()` a vittoria.
- `setAmbientActive(false)` in Home (niente loop continuo fuori partita); riattivato in partita salvo `prefers-reduced-motion`.

## Build web

```powershell
npm install
npm run build        # tsc --noEmit && vite build → dist/
npm run dev -- --host 127.0.0.1 --port 5173
```

## Build Android (APK debug) — prerequisiti macchine Windows

Capacitor/Android richiedono **JDK 21** (il JDK 17 di sistema fallisce con “invalid source release: 21”). Su questa macchina il JDK 21 è quello di Android Studio:

```powershell
# da root progetto
npx cap sync android

$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
cd android
.\gradlew.bat assembleDebug --console=plain
# APK: android\app\build\outputs\apk\debug\app-debug.apk (~5 MB)
```

Errori già visti e rimedi:

- `android platform has not been added` dopo `cap sync` lanciato **dentro** `android/`: eseguire `npx cap sync android` dalla root.
- Vecchio APK non aggiornato: controllare data/ora del file dopo la build; prima `cap sync`, poi gradle.
- Serve installare con `adb install -r <apk>` o aprire il file sul telefono.

## Screenshot automatici (verifica visiva)

Script locale (fuori repo, potrebbe non sopravvivere a pulizie temporanee): `C:\Users\stevr\AppData\Local\Temp\opencode\memory-screenshot.mjs`

- Usa Edge headless via CDP sulla porta 9333 contro `http://127.0.0.1:5173/`.
- Cattura: Home (inizio sessione: GIOCA disattivo), Home dopo scelta 36 (GIOCA attivo), gioco 36/54 portrait+landscape, temi Neon/Pizzeria, pannello genitori, tutte le carte scoperte a 36 e 54.
- **Attenzione:** dopo la modifica “scelta obbligatoria”, lo script deve cliccare prima un bottone taglia (`[aria-label^="36 carte"]`) e poi `.play-button`, altrimenti GIOCA disattivo non entra in partita.
- Gli screenshot buoni vengono copiati in `mockups/`.

## Git

La cartella di lavoro **non è un repo git**: prima di refactor ampi valutare `git init` + primo commit (escludendo `node_modules/`, `dist/`, output gradle).
