# Funzionamento (come lavora il gioco oggi)

## Flusso Home → Partita → Vittoria

1. **Avvio a freddo:** Home con mascotte, fasce difficoltà, GIOCA disattivo (grigio). Nessuna taglia preselezionata.
2. Il bambino (o un adulto) tocca una taglia: la fascia si accende, GIOCA diventa oro/attivo.
3. La scelta resta valida per tutta la sessione, anche tornando alla Home dopo una partita.
4. **GIOCA** apre la partita alla taglia scelta.
5. A fine partita: stelle (solo errori), badge Perfetto se 0 errori, statistiche salvate, azioni “ancora” / Home.

Implementazione: `sessionBoardSize: BoardSize | null` in memoria in `createApp` (`src/ui/app.ts`). Al cold start è `null`; il click su una taglia imposta sia `sessionBoardSize` sia `settings.boardSize` (persistito), poi `renderHome()` ridisegna con GIOCA attivo. `renderGame()` usa `settings.boardSize`.

## Difficoltà e budget errori

- `errorBudget(boardSize) = max(4, round(coppie × 0,45))` → 36 carte = 8 errori.
- Stelle: 3 se 0 errori; 2 se errori ≤ ceil(budget/2); altrimenti 1. Mai sotto 1 a partita completata.
- Il budget **non** termina mai la partita.

## Mazzo (`src/lib/deck.ts` → `buildDeck`)

- Pool ordinato: prima le figure tier 1 (18) mescolate, poi le tier 2 (18) mescolate.
- Selezione con allontanamento dei gruppi di somiglianza (`group` in `themes.ts`): prima passata prende solo gruppi non già usati; eventuale recupero dalla lista “skipped” solo se mancano figure.
- Risultato per taglia:
  - fino a 36 carte (≤18 coppie): solo figure tier 1 (a 36 sono esattamente le 18 familiari);
  - 42 carte (21 coppie): 18 base + 3 extra tier 2 casuali;
  - 48 carte (24 coppie): 18 + 6 extra casuali;
  - 54 carte (27 coppie): 18 + 9 extra casuali.
- Le extra sono casuali a ogni partita Super (“scoperte” nuove), senza sblocchi/menu.
- Layout griglia: `bestGridShape` sceglie la fattorizzazione con carte più grandi nell’area disponibile (portrait/landscape, telefono/tablet). Il vassoio sottrae cornice+padding al calcolo in `layout()` in `app.ts`.

## Flusso di flip (`flipCard` in `app.ts`)

- Stati carta: `down | up | matched | wrong`.
- Con la prima carta scoperta: attesa. Alla seconda: `resolving = true` blocca i tocchi.
- Match (dopo ~260 ms): stato matched, combo++, burst+onda d’urto su entrambi i centri, suono match, eventuale combo badge ×2/×3…; vince quando coppie = totale.
- Errore (dopo ~420 ms): stato wrong (resta faccia in su), wiggle, poi dopo ~850 ms torna giù; `seenMisses` conta se almeno una delle due istanze era già stata vista in un errore precedente.
- Suono flip a ogni scoperta: `feedback.flip()` (fruscìo WebAudio) + vibrazione breve.

## Terreni di gioco

- Impostazione persistita `sceneTheme: 'toy' | 'neon' | 'pizzeria'`.
- La Home forza sempre `data-scene="toy"` (diurna); la partita usa `settings.sceneTheme` e lo switcher in basso lo cambia al volo (aggiorna anche le particelle ambientali via `feedback.setSceneTheme`).

## Area genitori

- Apertura: **pressione lunga (~850 ms)** sull’ingranaggio in Home (un bambino di 5 anni non la attiva per caso; da tastiera/screen reader l’ingranaggio risponde anche al click senza detail).
- Contenuti: toggle Audio, toggle Vibrazione, segmenti Effetti (Pieni/Ridotti/Spenti), statistiche (stelle/partite/perfette), medaglie per taglia, ultime 8 partite, reset progressi con doppia conferma (primo tocco arma, secondo azzera storico).
- Totale stelle = somma stelle delle partite completate (`starsForGame`).

## Persistenza locale

Chiavi `localStorage`:

- `memory-coppie.settings.v1` — Settings (sound, vibration, effects, boardSize, themeId, sceneTheme, mode, perfectGoal).
- `memory-coppie.history.v1` — ultime 50 GameRecord.

Note:

- Migrazione già presente: vecchio `themeId='animali'` → `'mondo'`.
- Campi legacy `mode`/`perfectGoal` restano nello storage e nello storico, ma la UI non li espone più: il gioco è sempre gentile e “perfetto” è derivato da errori = 0. Non rimuoverli senza gestire la migrazione dei dati esistenti.
- In futuro su Android lo storage astratto potrà passare a Capacitor Preferences; per ora `localStorage` funziona nella WebView.
