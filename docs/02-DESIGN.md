# Linee guida di design

## Direzione approvata

“Premium casual-game tattile” (riferimenti di sensazione: Clash of Clans, Wild Castle, Brawl Stars, kit UI mobile), ma **luminosa e adatta a 5 anni**. Le reference originali sono in `scratch/art-ideas/` (6 immagini) e vanno usate solo come ispirazione di linguaggio visivo: palette, cornici, bottoni, atmosfera. Mai copiare asset/marchi dei giochi citati.

## Regole non negoziabili

- Zero sfondi bianchi/monocolore piatti: sempre una scena/terreno ricco.
- Bottoni/pannelli **tattili 3D**: bordo spesso scuro, gradiente, highlight superiore, ombra/solido inferiore, pressione verso il basso al tocco.
- Niente emoji nude come icone di navigazione: **icone SVG chunky** personalizzate.
- Profondità: vignetta morbida, particelle ambientali lente, contrasto netto tra sfondo e carte.
- Niente rosso punitivo sugli errori: wiggle morbido arancione.
- Niente strobo; rispettare `prefers-reduced-motion` e l’impostazione effetti (Pieni/Ridotti/Spenti).

## Home (stato attuale)

- Sempre **diurna e luminosa**, anche se il terreno di gioco selezionato è notturno.
- Dall’alto in basso: mascotte → fasce difficoltà → **GIOCA in basso** (flusso naturale “scegli, poi gioca”).
- Mascotte: asset locale `src/assets/mascotte.webp` (vedi `04-ARCHITETTURA-BUILD.md`), alone dorato, ombra d’appoggio, animazione idle dolce + scintille. Non coprirla con badge (la pillola stelle sta sopra, senza toccarla).
- Palette Home: azzurro cielo/ciano, crema, parquet caldo, giallo-oro, corallo, blu elettrico. **Stop al viola pesante** nella Home di default.
- Controlli in Home: audio (alto a sinistra), ingranaggio genitori (alto a destra, pressione lunga), pillola stelle totali se > 0, fasce difficoltà, GIOCA.
- Eliminati volontariamente: etichetta tema, icone tema disabilitate, riga Terreno, tasti modalità, nota testuale, puntini sui numeri.

## Terreni di gioco (solo schermata partita)

Sistema modulare `data-scene` + variabili CSS in `src/styles/game-screen.css`; switcher in basso nella partita, tema salvato in locale:

1. **Giocattoli** (default): parete azzurra, parquet, tappeto blu a nuvole nel vassoio, cornice legno miele, dorso con stella gialla.
2. **Neon**: blu elettrico, scacchi in prospettiva, anelli dorati/fulmini, dorso con anello-fulmine.
3. **Pizzeria Soft**: viola da palco, scacchi morbidi, lucine a festone, dorso con emblema pizza. Evocazione sala giochi, **zero horror**, adatta a 5 anni.

## Carte

- Dorso lavorato per tema: gradiente, bordo in rilievo, motivo tenue, emblema centrale, highlight.
- Fronte: fondo tinta morbido a tutta faccia (niente disco/bolla costrittiva), illustrazione SVG grande (~92%).
- Coppia trovata: anello dorato, badge stellina SVG, pop, burst di stelline da entrambe le carte, onda d’urto, suono con pitch crescente in combo.
- Errori: rimangono scoperte mentre ondeggiano, poi si richiudono; nessun segno punitivo.

## Figure

Insieme misto “mondo familiare”, disegnato originale (mai ricalco dei file Helpful Games):

- **Base (18, tier 1):** elefante, giraffa, tartaruga, pinguino, farfalla, aereo, autobus, barca, banana, fragola, casa, albero, fiore, sole, arcobaleno, ombrello, chiave, libro.
- **Extra (tier 2, 18):** treno, pesce, gelato, carota, fungo, nuvola, luna, pallone, cappello, mela, camion, moto, pizza, bicicletta, elicottero, lampada, sedia, orologio.
Lettera: figure intere/oggetti interi, sagome distinguibili anche a 54 carte; mai volti frontali simili in batteria.

## Audio/feedback

- Suoni sintetizzati WebAudio (offline, nessun file): flip = fruscìo filtrato (`flip()`), match = arpeggio breve, combo = pitch crescente, vittoria = jingle + coriandoli.
- Controlli genitori: audio, vibrazione, effetti Pieni/Ridotti/Spenti.
- Canvas particelle: ambientali lente + burst + shockwave + pioggia vittoria.
