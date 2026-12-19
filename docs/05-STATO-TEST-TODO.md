# Stato, test e prossimi passi

Aggiornato: 19 dicembre 2026

## Fatto e verificato

- [x] Home premium diurna con mascotte, fasce difficoltà, GIOCA in basso disattivo a inizio sessione e attivo dopo la scelta.
- [x] Rimossi: “Il mio mondo”, icone tema disabilitate, riga Terreno in Home, tasti modalità, nota testuale, puntini sui numeri.
- [x] Terreno selezionabile solo in partita (switcher Giocattoli/Neon/Pizza), persistito.
- [x] Figure SVG ~92% della faccia, niente bolla; leggibilità controllata a 36 e 54 carte (screenshot in `mockups/`).
- [x] Pool Super: 42→+3 extra, 48→+6, 54→+9 casuali da tier 2; base familiare sempre presente.
- [x] Suono flip di carta sintetizzato (`flip()`), distinto dal suono match.
- [x] Area genitori (pressione lunga ingranaggio): audio/vibrazione/effetti, statistiche, medaglie, storico, reset con conferma.
- [x] `npm run build` verde; screenshot landscape/portrait/fasce/temi/pannello verificati a vista.
- [x] APK debug Android generato (`android/app/build/outputs/apk/debug/app-debug.apk`, ~5 MB) con JDK 21 di Android Studio.

## Test da fare sul device reale (Pixel 9)

Al primo utilizzo dopo reinstallazione APK:

1. Avvio a freddo: GIOCA disattivo, nessuna taglia accesa → tocca una fascia → GIOCA si accende.
2. Dimensioni touch su fasce e carte a 36 e 54 in verticale e orizzontale; figure riconoscibili?
3. Flip: il fruscìo si sente/sembra carta? Volume adeguato? Vibrazione presente?
4. Partita completa: stelle, badge Perfetto se 0 errori, combo ×2/×3, pioggia finale.
5. Uscita e rientro in Home: la scelta resta; chiusura e riapertura app: scelta azzerata.
6. Area genitori: pressione lunga ingranaggio, toggle, statistiche aggiornate dopo una partita.
7. Switcher terreno in partita Neon/Pizzeria e ritorno alla Home (deve restare diurna).

Segnare qui eventuali fix richiesti dall’utente prima di continuare con le feature.

## Prossimi passi consigliati (in ordine)

1. **Fix dal test su Pixel 9** (priorità su tutto).
2. Icona app + splash personalizzati (oggi Capacitor usa le risorse di default).
3. Build release: chiave di firma + AAB per Play Store (se si distribuirà fuori dalla cerchia familiare).
4. Pulizia legacy (basso rischio, fare con screenshot prima/dopo):
   - rimuovere CSS inutilizzato in `style.css` (vecchia Home) e classi morte in `home-screen.css` (`.theme-button`, `.mode-button`, `.scene-pick-button`, `.home-note`, `.scene-quick-*`);
   - valutare rimozione dei campi `mode`/`perfectGoal` da Settings/storico con migrazione dati;
   - rimuovere icone SVG non più usate in Home (paw/bus/apple/key/infinity/target) se confermate inutilizzate anche altrove.
5. Eventuali nuove figure: aggiungerle come tier 2 (extra Super) con gruppo di somiglianza coerente; ricontrollare screenshot 54.
6. `git init` + primo commit prima di refactor ampi.

## Rischi / note aperte

- Il server Vite dev viene terminato dai timeout dell’ambiente: se `127.0.0.1:5173` non risponde, riavviarlo (comando in `00-HANDOFF.md`). Nel browser, dopo modifiche: Ctrl+F5.
- La figura “sedia” a 54 carte somiglia un po’ a una scala: rivalutare dal vivo sul Pixel 9.
- Mela e fragola sono volutamente in gruppi diversi (`fruit-apple` vs `fruit-red`) così la mela può essere pescata nei Super; le sagome restano distinguibili.
- Lo script screenshot è in Temp (`memory-screenshot.mjs`): se manca, rigenerarlo seguendo `04-ARCHITETTURA-BUILD.md`.
- Copyright: usare solo ispirazione da reference e figure originali; non copiare asset di Helpful Games o dei mondi evocati (Toy Story/Sonic/FNaF).
