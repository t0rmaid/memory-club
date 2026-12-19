# Handoff — Memory delle Coppie

Ultimo aggiornamento: 19 dicembre 2026

## Riprendere in 2 minuti

1. Apri la cartella `D:\Download\opencode\memorycards-game`.
2. Avvia la demo: `npm run dev -- --host 127.0.0.1 --port 5173`
3. Se il browser mostra la vecchia versione: **Ctrl+F5**.
4. Leggi in ordine: questo file, poi `05-STATO-TEST-TODO.md`, poi `02-DESIGN.md` se devi toccare la UI.

## Stato attuale in una riga

Prototipo giocabile e verificato in browser + APK debug Android generato. Home semplificata con scelta difficoltà obbligatoria per sessione, figure SVG grandi, suono flip di carta, area genitori con statistiche/medaglie locali.

## Stato dell'ultima sessione

- Home: mascotte in alto, fasce difficoltà, **GIOCA in basso disattivo** finché non si sceglie una taglia.
- La scelta taglia **non** viene ripristinata al riavvio a freddo: vale solo in memoria per la sessione (`sessionBoardSize` in `src/ui/app.ts`).
- Niente più: scritta “Il mio mondo”, icone tema sotto GIOCA, riga Terreno in Home, tasti modalità, nota testuale, puntini sui numeri.
- Figure: niente “bolla”; illustrazione all’incirca al 92% della faccia.
- Livelli Super 42/48/54: base familiare (18) + extra casuali da pool Veicoli/Cibo/Oggetti.
- Audio flip: fruscìo di carta sintetizzato WebAudio in `src/lib/feedback.ts` (`flip()`).

## Comandi essenziali

```powershell
npm run dev -- --host 127.0.0.1 --port 5173   # demo browser
npm run build                                  # typecheck + build web (dist/)
npx cap sync android                           # da root progetto, NON da android/
```

Build APK debug (serve JDK 21, vedi `04-ARCHITETTURA-BUILD.md`):

```powershell
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
cd android; .\gradlew.bat assembleDebug --console=plain
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

## Screenshot di riferimento

Cartella `mockups/`:

- `home-premium-portrait.png` / `home-premium-landscape.png` — Home (GIOCA disattivo a inizio sessione)
- `home-selected` (se presente) — Home dopo scelta taglia, GIOCA attivo
- `game-premium-*.png` — schermata di gioco nei 3 terreni
- `figures-36.png` / `figures-54.png` — carte scoperte per controllo leggibilità
- `parent-area.png` — pannello genitori

## Prima cosa da fare alla ripresa

1. Reinstallare/aggiornare l’APK sul Pixel 9 e provare Home + una partita 36 e una 54.
2. Raccogliere eventuali fix dal test reale prima di aggiungere nuove feature.
3. Solo dopo: icona/splash personalizzati e build release firmata (vedi `05-STATO-TEST-TODO.md`).
