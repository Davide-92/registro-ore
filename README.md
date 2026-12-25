# Registro Ore

PWA (Progressive Web App) per il tracciamento delle ore lavorative giornaliere.  
Funziona direttamente nel browser, senza installazione, senza account, senza server.

## Funzionalità principali

- Inserimento giornaliero di ingresso e uscita con calcolo automatico di straordinari o ore mancanti
- Calendario mensile per navigare rapidamente tra i giorni
- Gestione assenze: Ferie, Malattia, Permesso (tutta la giornata o ore parziali)
- Archivio storico con filtri per tipo di giornata, barra di ricerca ed eliminazione delle singole giornate
- Festività configurabili con aggiornamento automatico al cambio anno
- Esportazione dati in formato XLSX (un foglio per mese con totali) e CSV
- Backup automatico a ogni salvataggio e ripristino completo tramite file JSON
- Reminder di backup se il backup non riesce e l'ultimo risale a 7 o più giorni prima
- Funziona offline, dopo una prima apertura con connessione (vedi "Uso offline")

## Novità della versione 1.4

- **Backup automatico**: parte a ogni "Salva giornata" e a ogni eliminazione. Nei browser compatibili sostituisce il file precedente nella cartella scelta
- **Eliminazione giornate**: pulsante ✕ su ogni riga dell'Archivio, con richiesta di conferma
- **Assenze per tutta la giornata**: gli orari di ingresso e uscita vengono svuotati automaticamente, e ricompaiono tornando a "Normale" o "Ore specifiche"
- **Uso offline**: ora funziona davvero, tramite il file `sw.js`
- **Nuova icona**: orologio stilizzato grigio chiaro su sfondo blu-violetto scuro
- **Nuova festività**: 4 ottobre, San Francesco d'Assisi (aggiunta anche alle liste già salvate)
- **Reset più sicuro**: se scegli di fare il backup prima del reset e il backup non riesce, i dati non vengono cancellati

## Come usarla

Apri il link nel browser del tuo telefono o computer.  
Su **Android (Chrome)**: menu ⋮ → "Aggiungi a schermata Home"  
Su **iPhone (Safari)**: tasto condividi → "Aggiungi a schermata Home"

L'app si comporta come un'applicazione nativa, senza bisogno di app store.

## Uso offline

Per funzionare senza connessione l'app deve essere pubblicata su un sito **https** (per esempio GitHub Pages), con questi due file **nella stessa cartella**:

- il file HTML dell'app (per esempio `index.html`)
- `sw.js`, con esattamente questo nome

Poi, su ogni dispositivo:

1. Apri il link **con la connessione attiva** e attendi qualche secondo.
2. Da quel momento l'app si apre anche offline, compresa l'esportazione XLSX.

Quando c'è connessione viene sempre caricata la versione più recente della pagina. Cancellando i dati di navigazione si perde anche la copia offline (e i dati dell'app).

Aprendo il file direttamente dal disco il service worker non si attiva: il file funziona comunque senza rete, ma l'esportazione XLSX richiede la connessione.

## Dove vengono salvati i dati

I dati vengono salvati nel **localStorage** del browser, localmente sul tuo dispositivo.  
Non vengono trasmessi a nessun server. Ogni persona che usa l'app ha il proprio archivio privato e separato.

> ⚠️ Pulire la cache del browser cancella anche i dati dell'app.  
> Conserva il file di backup: serve per ripristinarli da **Settings → Importa backup**.

## Impostazioni configurabili

- Ore lavorative dovute al giorno (default: 8h)
- Pausa pranzo default (default: 60 min)
- Orario di ingresso e uscita default
- Anno di riferimento per le festività
- Festività personalizzabili (aggiungi, modifica, elimina)
- Cartella del backup automatico (nei browser compatibili)

## Esportazione

Da **Settings → Esportazione dati**:
- **XLSX**: un foglio Excel per ogni mese, con riga di totale finale
- **CSV**: formato universale compatibile con qualsiasi applicazione

## Backup e ripristino

### Backup automatico

Al primo salvataggio l'app chiede di scegliere una cartella. Da quel momento aggiorna sempre lo stesso file, `registro-ore_backup.json`. Il browser può chiedere di nuovo il permesso di scrittura.

Se il file già presente contiene giorni che non ci sono più nell'app e che non hai eliminato tu (per esempio dopo un Reset), prima di sovrascriverlo viene copiato in `registro-ore_backup_precedente.json`.

| Browser | Comportamento |
|---|---|
| Chrome, Edge (e altri che permettono di scegliere una cartella) | Il file nella cartella scelta viene sostituito |
| Firefox, Safari, iPhone (e altri senza questa funzione) | Il file viene scaricato in Download: il browser può creare più copie |

Di solito non è possibile selezionare direttamente la cartella Download: crea una sottocartella, per esempio `Download\RegistroOre`.

### Da Settings → Backup e ripristino

- **Backup automatico**: mostra la cartella in uso e permette di cambiarla
- **Esporta backup**: salva subito un file JSON con tutti i dati (giorni, festività, impostazioni)
- **Importa backup**: ripristina da un file JSON precedente con anteprima dei dati

## Tecnologie

HTML, CSS, JavaScript vanilla, nessun framework.  
Due risorse esterne, salvate in locale per l'uso offline: i font di Google Fonts e la libreria [SheetJS](https://sheetjs.com) (da cdnjs) per l'esportazione XLSX.  
Il service worker (`sw.js`) gestisce la copia offline.  
I dati vengono salvati tramite `localStorage` del browser; la cartella del backup viene ricordata tramite `IndexedDB`.

## Versione

1.4
