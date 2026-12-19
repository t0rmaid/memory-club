# Progetto e scopo

## Cos’è

Gioco **Memory (trova le coppie)** per Android, gratuito, offline, senza pubblicità, senza acquisti in-app, senza account e senza cloud. I dati restano solo sul dispositivo, con un unico profilo locale.

## Per chi

Bambino di quasi 5 anni, molto forte nella memoria visiva:

- già a suo agio con **36 carte / 18 coppie**;
- riconosce e si trova bene con i soggetti familiari del sito di riferimento Helpful Games;
- device di test reale: **Google Pixel 9**, oltre a telefono/tablet in generale.

Il riferimento meccanico è Helpful Games Memory (`https://www.helpfulgames.com/subjects/brain-training/memory.html`), ripensato con interfaccia mobile premium e ricompense più gratificanti.

## Principi di gioco (decisi)

- **Niente sconfitta/frustrazione:** la partita non si chiude mai per troppi errori. Il budget errori serve solo a calcolare le stelle.
- **Modalità gentile sempre attiva:** rimossi i tasti modalità dalla Home; stelle e badge “Perfetto” sono calcolati automaticamente a fine partita.
- **Stelle solo sugli errori, mai sul tempo:** nessuna pressione cronometrica sul bambino.
- **Partita perfetta:** completare con 0 errori; viene rilevata automaticamente.
- **Touch sicuri:** target ampi, blocco tocchi durante flip/risoluzione, flip 3D fluido.
- **Zero testi bloccanti per il bambino:** i testi tecnici vivono solo nell’area genitori.

## Taglie e difficoltà (Home)

Taglie supportate: 12, 16, 20, 24, 28, 30, 36, 42, 48, 54.

Fasce visuali in Home:

| Fascia | Colore | Taglie | Nota |
|---|---|---|---|
| Facile ★ | verde | 12 · 16 · 20 | si parte |
| Medio ★★ | gialla | 24 · 28 · 30 · **36** | livello già padroneggiato dal bambino |
| Super ★★★ | corallo | 42 · 48 · 54 | sfida + carte nuove |

Il **36 è il default concettuale** del bambino, ma a ogni avvio a freddo nessuna taglia parte preselezionata: va scelta una volta per sessione (vedi `00-HANDOFF.md`).

## Statistiche tracciate (solo area genitori)

Per ogni partita completata: data, taglia, tema, mosse, errori, errori su carta già vista (“seen misses”), durata, completata, perfetta. Storico locale conservato: ultime 50 partite; il pannello ne mostra 8.

Medaglie locali per taglia, basate sui completamenti a quella taglia:

- Bronzo: ≥ 1 completamento
- Argento: ≥ 3 completamenti
- Oro: ≥ 5 completamenti

## Fuori scope per ora

- Account, cloud, backup/export, multi-profilo.
- Pubblicità, IAP, shop, valute.
- Temi carte separati selezionabili (Veicoli/Cibo/Oggetti sono diventati pool di carte extra, non temi).
- Build store/release firmata e icona/splash definitivi.
