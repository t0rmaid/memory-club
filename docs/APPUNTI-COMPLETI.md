# Memory Club — Appunti e Documentazione Completa

> Ultimo aggiornamento: **19 dicembre 2026**
> Versione rilasciata: **`v1.0.0`** · Repo pubblico: https://github.com/t0rmaid/memory-club
> Release APK: https://github.com/t0rmaid/memory-club/releases/tag/v1.0.0 (`MemoryClub-v1.0.0.apk`)
> Stato build: `npm run build` OK (`tsc --noEmit && vite build`, 0 errori, 0 warning) · APK compilato e pubblicato.

---

## 1. Identità del progetto
- **Nome app**: `Memory Club` (precedentemente *Memory delle Coppie*)
- **App ID / Package**: `com.memorycoppie.app`
- **Target**: app Android portrait-only (`android:screenOrientation="portrait"` in `android/app/src/main/AndroidManifest.xml`), costruita come web app offline-first dentro Capacitor.
- **Pubblico**: bambini — nessuna pressione sul tempo (le stelle valutano solo gli errori), Area genitori protetta da pressione prolungata (850 ms) e doppia conferma su *Azzera progressi*.
- **Stack**: TypeScript (`strict: true`) + Vite 7 + Capacitor 9 (Android) — zero framework UI, zero CDN esterni, tutti gli asset locali in `src/assets/`.

---

## 2. Comandi utili (Build & APK Android)

### Build web
```powershell
npm run dev      # sviluppo locale
npm run build    # tsc --noEmit && vite build
```

### Sync Capacitor & Build APK debug (Windows PowerShell)
```powershell
npx cap sync android
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "C:\Users\stevr\AppData\Local\Android\Sdk"
android\gradlew.bat -p android assembleDebug
```
- Output APK: `android\app\build\outputs\apk\debug\app-debug.apk`
- *(Nota: se usi `android\local.properties` con `sdk.dir=...` puoi evitare `$env:ANDROID_HOME`.)*

---

## 3. Mappa file principali

| File | Ruolo |
|---|---|
| `index.html` | Entry point HTML (`<title>Memory Club</title>`) |
| `capacitor.config.ts` | Config Capacitor (`appName: 'Memory Club'`, `webDir: 'dist'`) |
| `android/app/src/main/AndroidManifest.xml` | Blocco orientamento `portrait` |
| `android/app/src/main/res/values/strings.xml` | Nome app Android (`Memory Club`) |
| `android/app/src/main/res/values/ic_launcher_background.xml` | Colore sfondo icona adattiva (`#4324C4`) |
| `src/main.ts` | Bootstrap CSS, `Feedback`, `loadSettings`, `createApp` |
| `src/lib/types.ts` | Tipi (`BoardSize`, `SceneThemeId`, `SeasonSetting`, `HomeLighting`, `Settings`, `GameRecord`, `MemoryCard`) |
| `src/lib/deck.ts` | Taglie tabellone (12–54), `buildDeck` (tier 1/2 + anti-doppione `group`), `starsForGame`, `errorBudget`, `bestGridShape` |
| `src/lib/themes.ts` | Catalogo figure (`THEMES`, al momento tema `'mondo'` con 36 figure) |
| `src/lib/figure-art.ts` | 36 SVG inline con `viewBox` quadrato auto-centrato e `preserveAspectRatio="xMidYMid meet"` |
| `src/lib/storage.ts` | Persistenza `localStorage` (`memory-coppie.settings.v1`, `memory-coppie.history.v1`, max 50 partite) |
| `src/lib/feedback.ts` | Audio (`card-flip.mp3` via Web Audio API + fallback synth), chime stelle, fanfare vittoria 1/2/3, particelle/shockwave/pioggia/fuochi su `<canvas>` |
| `src/lib/ambient.ts` | 5 loop MP3 ambientali reali (`ambient-{home,room,arcade,pizzeria,xmas}.mp3`) con autoplay nativo Android e pausa in background |
| `src/lib/updater.ts` | Controllo aggiornamenti via GitHub Releases (`t0rmaid/memory-club/releases/latest`) richiamato solo dall'Area genitori |
| `src/ui/app.ts` | Rendering Home, Area genitori, partita, selettore stanze, celebrazioni 1/2/3 stelle, timeout legati ad `AbortController` |
| `src/styles/home-screen.css` | Scena Home *street/parchetto*, dock compatto traslucido, selettore stanze, atmosfere `day/sunset/night`, overlay Natale |
| `src/styles/game-screen.css` | 4 stanze illustrate, vassoio semitrasparente, carte trovate che svelano la stanza, overlay atmosferici, fix popup vittoria |

---

## 4. Asset grafici e audio in `src/assets/`

- `src/assets/figures/*.webp` — **36 nuove icone WebP trasparenti** estratte da `scratch/icons/foglio-36.jpeg`, uniformate nello stile 2D cel-shaded e caricate via `import.meta.glob`.
- `src/assets/rooms/*.webp` — **4 nuove icone stanza WebP trasparenti** (`natale`, `toy`, `neon`, `pizzeria`) estratte da `scratch/icons/temi1.jpeg`.
- `src/assets/bg-home-xmas-{day,sunset,night}.webp` — **3 varianti reali del parchetto street di Natale** (giorno, tramonto, sera con lampioncino acceso).
- `src/assets/mascot-street-winter.webp` — **mascotte street invernale** (piumino, berretto col pompon, sciarpa rossa, piedi a terra senza mantello).
- `src/assets/ambient-{home,room,arcade,pizzeria,xmas}.mp3` — **5 loop MP3 ambientali reali** con autoplay nativo su Android (`setMediaPlaybackRequiresUserGesture(false)`).
- `src/assets/select.mp3` — suono reale dei tasti UI (`feedback.pop()`).
- `src/assets/card-flip.mp3` — suono reale sfoglio carta (`gain: 0.34`, bilanciato sotto gli ambienti).
- `src/assets/app-icon.webp` — icona iOS-style con una sola carta 3D lucida (`icon-app-1.jpeg`), ridimensionata nella safe zone adattiva Android (`72%`, sfondo `#191547`).

---

## 5. Funzionalità e fix completati in questa sessione

1. **Audio flip reale** (`src/assets/card-flip.mp3`) decodificato via Web Audio API con fallback sintetizzato.
2. **Mascotte Home senza reset animazione**: la scelta della difficoltà aggiorna il DOM *in place* invece di ricreare la Home.
3. **Rimosso badge a stella** (`.matched-badge`) dalle carte trovate.
4. **36 figure SVG centrate e ingrandite**: `viewBox` quadrato calcolato per ogni figura (risolti tagli su `giraffa`, `carota`, `elefante`, ecc. + fix attributo `stroke` duplicato su `elefante`); `.figure-art` portata al `98%`.
5. **Vittoria a 3 livelli con mascotte dedicate**:
   - 1 stella (*Ben fatto!*), 2 stelle (*Bravissimo!*), 3 stelle (*CAMPIONE!* con raggi dorati, onda di carte, fuochi a ondate e fanfara estesa).
   - Stelle che si accendono una alla volta con `starChime` e mini-burst.
   - **Bug fix #4**: `.win-mascot-wrap` convertito a flex con `overflow: hidden` e altezza esplicita su `.win-mascot` (`clamp(120px, 21dvh, 184px)`) così non copre mai più i tasti *Replay* / *Home* su WebView Android.
6. **4 stanze illustrate ben visibili**:
   - Vassoio semitrasparente (`blur(2px)`) e carte trovate ridotte/sfumate (`scale(0.86); opacity: 0.44`) per svelare progressivamente la stanza.
   - Overlay animati leggeri per ogni stanza (raggio di sole + pulviscolo in Cameretta; luci cyan/magenta + sweep in Arcade; fuoco forno + vapore + luci a filo in Pizzeria; bagliore caminetto + scintillio albero + neve in Natale).
7. **Home *street/parchetto* + evento stagionale alla WoW**:
   - Dock difficoltà compatto e semi-trasparente in basso + **selettore delle 4 stanze con icona** sotto la difficoltà.
   - Mascotte "appoggiata a terra" (rimosso alone dorato e oscillazione sospesa).
   - `Stagione: Auto / Natale / Classico` (`Auto`: Natale attivo dal **1° dic al 6 gen**) e `Luce Home: Auto / Giorno / Tramonto / Sera` nell'**Area genitori** con anteprima live.
   - Effetti stagionali/orari: luci natalizie SVG, neve animata, tinteggiature golden hour/notte, stelline tremolanti, nuvole e uccellini.
8. **Timer sicuri**: tutti i `setTimeout` di gioco e di vittoria sono collegati allo `AbortController` di `renderGame()`.
9. **`prefers-reduced-motion` rispettato** in CSS e in `Feedback.seedAmbient()`.
10. **Nome aggiornato a `Memory Club`** + blocco orientamento **portrait** su Android.

---

## 6. Ottimizzazioni performance & UX (19 dic sera)

- [x] **Eliminati ~144 `filter: drop-shadow` simultanei**, `backdrop-filter: blur` sul vassoio e `blur`/`mix-blend-mode` sulle luci delle stanze.
- [x] **Animazioni continue nelle stanze disattivate** durante la partita (GPU quasi a zero → telefono fresco).
- [x] **Carte *flat 2D* tattili** con flip orizzontale `scaleX` (rimossi `will-change: transform`, `preserve-3d` e `perspective` dalle 48 carte).
- [x] **Effetti match brillanti ripristinati**: `22` particelle per carta + shockwave dorato (`MAX_PARTICLES = 130`, `MAX_SHOCKWAVES = 6`, senza blending `'lighter'`), attivi solo ~0,7 s al momento del match.
- [x] **Canvas `<fx-canvas>` rigorosamente on-demand** (`dpr` cappato a `1.5`).
- [x] **Instant tap-through**: toccando una terza carta mentre una coppia sbagliata è ancora scoperta, le due carte si richiudono istantaneamente e si gira subito la nuova carta (`0 ms` di attesa!).
- [x] **Repository Git + GitHub pubblico + Release `v1.0.0`** pubblicati con `MemoryClub-v1.0.0.apk` e controllo aggiornamenti nell'Area genitori (`src/lib/updater.ts`).
- [x] **Home compattata a `100dvh`**: `GIOCA` sempre visibile, mascotte scalata sull'altezza dello schermo, 5 pillole difficoltà compatte senza stelline (`20 | 30 | 36 | 42 | 48`), `Natale` bianco-neve vs verde selezionato, anello dorato `650ms` attorno all'ingranaggio Area genitori.
- [x] **Riga `Luce Home` compattata** in colonna nell'Area genitori.
- [x] **Selettore stanza rimosso dalle stanze di gioco** (si sceglie solo in Home → ~85 px recuperati in basso).
- [x] **Tutti gli asset immagini richiesti completati** ✅ (nessun asset più in attesa del reset quota).

---

## 7. Roadmap / Idee future (Giro 2)

- [x] **Suoni ambientali (rumori bianchi)** procedurali via Web Audio API (`src/lib/ambient.ts`) con toggle **Suoni ambientali** nell'Area genitori:
  - Soggiorno di Natale: crepitio caldo del caminetto + soffio lieve fuori dalla finestra.
  - Pizzeria: calore e crepitio morbido del forno a legna.
  - Home: brezza leggera del parchetto (+ scampanellio lontanissimo in stagione Natale).
  - Arcade: ronzio soffuso retrò.
  - Cameretta: tono di stanza caldo e silenzioso.
- [ ] Esplorare refactoring di `src/ui/app.ts` in moduli piccoli (`icons.ts`, `parent-panel.ts`, `home-screen.ts`, `game-screen.ts`).
- [ ] Inizializzare un repository **Git** con `.gitignore` (escludere `scratch/`, `dist/`, build Android).
- [ ] Aggiungere test unitari per `src/lib/deck.ts` e `src/lib/storage.ts`.
- [ ] Attivare opzionalmente in UI modalità `sfida`, `perfectGoal` e visualizzazione `seenMisses` nell'Area genitori.
- [ ] Rimuovere eventuali font dichiarati non caricati (`Nunito`/`Fredoka`) oppure includerli in locale, e ripulire regole CSS legacy in `src/style.css`.
