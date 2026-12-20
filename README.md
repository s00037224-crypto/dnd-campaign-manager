# Campaign Manager D&D

> Bozza iniziale del README. Le parti segnate con **TODO** vanno completate man mano che il progetto avanza.

## Panoramica

Applicazione web in React per gestire campagne di Dungeons & Dragons 5a edizione. Permette di consultare un Compendium di mostri e incantesimi, creare i propri personaggi e, per chi fa da Dungeon Master, organizzare campagne e sessioni.

Il progetto è stato realizzato per il corso di Frontend Programming di Epicode e dimostra l'uso di React, Redux con Thunk, React Router, chiamate ad API esterne e form controllati con validazione.

## Funzionalità

- [ ] Consultazione dei mostri con ricerca per nome, filtro per livello di sfida e paginazione
- [ ] Pagina di dettaglio per ogni mostro o incantesimo
- [ ] Registrazione e login (autenticazione simulata)
- [ ] Gestione dei personaggi: creazione, modifica ed eliminazione
- [ ] Gestione delle campagne da parte del Dungeon Master
- [ ] Inserimento dei personaggi nelle campagne
- [ ] Mostri homebrew creati dal DM
- [ ] Viste e permessi diversi in base al ruolo (giocatore o DM)

## Ruoli

| Ruolo               | Cosa può fare                                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Visitatore          | Consultare la Home e il Compendium, registrarsi e fare il login                                                                                                                |
| Giocatore           | Tutto ciò che fa il visitatore, più gestire i propri personaggi e consultare le campagne a cui partecipa                                                                       |
| Dungeon Master (DM) | Tutto ciò che fa il giocatore, più creare e gestire le proprie campagne, aggiungere personaggi alle campagne e creare mostri homebrew. Può avere anche propri personaggi (NPC) |

## Pagine

| Percorso                       | Pagina                                                                                                            | Accesso previsto                         | Stato       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ----------- |
| `/`                            | Home: introduzione, percorsi principali e mostro casuale                                                          | Tutti                                    | Segnaposto  |
| `/login`                       | Login                                                                                                             | Visitatori                               | Segnaposto  |
| `/register`                    | Registrazione                                                                                                     | Visitatori                               | Segnaposto  |
| `/compendium`                  | Elenco dei mostri con ricerca per nome, filtro per livello di sfida e paginazione                                 | Tutti                                    | Completata  |
| `/compendium/:category/:index` | Dettaglio di un mostro (per ora la categoria prevista è solo `monsters`)                                          | Tutti                                    | Completata  |
| `/characters`                  | I miei personaggi                                                                                                 | Utenti loggati                           | Segnaposto  |
| `/characters/new`              | Creazione di un personaggio (e modifica, riusando lo stesso form)                                                 | Utenti loggati                           | Segnaposto  |
| `/dm-dashboard`                | Dashboard del DM                                                                                                  | Solo DM                                  | Segnaposto  |
| `/campaign/:id`                | Dettaglio campagna: comandi di gestione per il DM proprietario, sola consultazione per i giocatori della campagna | Utenti loggati con accesso alla campagna | Da creare   |
| `*`                            | Pagina 404                                                                                                        | Tutti                                    | Completata  |

Le rotte sono definite in `src/App.jsx`. La colonna "Accesso previsto" indica il comportamento finale: le rotte protette per ruolo non sono ancora applicate. Le pagine "Segnaposto" esistono come rotta ma non hanno ancora il contenuto.

## Form con validazione

- Login
- Registrazione
- Creazione e modifica di un personaggio
- Creazione e modifica di una campagna
- Creazione e modifica di un mostro homebrew (solo DM)
- Aggiunta di un personaggio a una campagna (solo DM)

## Tecnologie utilizzate

- React (creato con Vite)
- Redux Toolkit e Redux Thunk per lo stato globale e le operazioni asincrone
- React Router per navigazione e rotte dinamiche
- React-Bootstrap e CSS personalizzato per lo stile
- JSON Server come API per dati dell'applicazione (utenti, personaggi, campagne)
- [D&D 5e API](https://www.dnd5eapi.co/docs) per i contenuti del Compendium

## Requisiti

- Node.js (versione LTS recente)
- npm

## Installazione e avvio

1. Clona il repository:

   ```
   git clone <indirizzo del repository>

   ```

2. Installa le dipendenze:

   ```
   npm install
   ```

3. Crea il file `.env` partendo dall'esempio e controlla i valori (vedi la sezione successiva):

   ```
   cp .env.example .env
   ```

4. Avvia JSON Server in un terminale:

   ```
   TODO: comando per avviare JSON Server (script in package.json)
   ```

5. Avvia l'applicazione in un secondo terminale:

   ```
   npm run dev
   ```

6. Apri nel browser l'indirizzo mostrato da Vite (di solito `http://localhost:5173`).

## Variabili d'ambiente

| Variabile              | Descrizione                                                   | Esempio                            |
| ---------------------- | ------------------------------------------------------------- | ---------------------------------- |
| `VITE_DND_API_URL`     | Indirizzo base della D&D 5e API                               | `https://www.dnd5eapi.co/api/2014` |
| `VITE_JSON_SERVER_URL` | Indirizzo di JSON Server                                      | `http://localhost:3001`            |
| `VITE_DND_HOST`        | Indirizzo del sito dell'API, usato per le immagini dei mostri | `https://www.dnd5eapi.co`          |

Dopo ogni modifica al file `.env` bisogna riavviare `npm run dev`.

## Dati (JSON Server)

Il file `db.json` contiene i dati di partenza. Collezioni previste (struttura provvisoria):

| Collezione   | Campi principali                                                       |
| ------------ | ---------------------------------------------------------------------- |
| `users`      | id, nome, cognome, email, password, ruolo, data di registrazione       |
| `characters` | id, ownerId, tipo (PG o NPC), nome, razza, classe, livello, campaignId |
| `campaigns`  | id, dmId, titolo, descrizione                                          |
| `sessions`   | id, campaignId, titolo, data, note                                     |
| `homebrew`   | id, dmId, dati del mostro personalizzato                               |

**TODO:** aggiornare i campi quando lo schema è definitivo.

### Utenti di prova

**TODO:** inserire email e password di un giocatore e di un DM per chi corregge il progetto.

## Scelte di progetto

- **Autenticazione simulata:** il login confronta email e password con i dati di JSON Server. Le password sono salvate in chiaro solo perché si tratta di una simulazione e non di un sistema reale. La sessione è mantenuta in Redux e nel `localStorage`.
- **Autorizzazioni nell'interfaccia:** JSON Server non applica permessi, quindi i controlli sui ruoli e sulla proprietà delle campagne sono gestiti dalle rotte protette e dai componenti.
- **Personaggi e campagne:** ogni personaggio appartiene al massimo a una campagna (campo `campaignId`), e in una campagna ogni giocatore può avere un solo personaggio. Questa regola non vale per gli NPC del DM.
- **Pagina campagna unica:** una sola rotta dinamica mostra contenuti diversi in base a chi la visita.
- **Filtro per livello di sfida (Compendium):** il filtro usa il parametro `challenge_rating` dell'API D&D 5e. Nei test, con valori decimali (1/8, 1/4, 1/2) l'API ignora il filtro e restituisce l'intero elenco dei mostri, quindi il menu offre solo i livelli interi da 0 a 30. I mostri con livello di sfida frazionario restano consultabili scegliendo "Tutti" o cercandoli per nome.
- **Ricerca e paginazione nel Compendium:** l'API restituisce l'elenco dei mostri con solo nome, indice e indirizzo. La ricerca per nome e la paginazione (12 mostri per pagina) sono quindi gestite nel browser, mentre il livello di sfida è un parametro della richiesta.
- **Immagini dei mostri:** l'indirizzo dell'immagine è costruito a partire dall'indice del mostro. Se un mostro non ha l'immagine, la card mostra un'immagine di riserva.

## Struttura del progetto

```
src/
  assets/        immagini e font
  components/    componenti riutilizzabili
    CustomNavbar, Footer            layout
    Loader, ErrorMessage            stati di caricamento ed errore
    SearchMonster, ChallengerFilter, MonsterFilters   filtri del Compendium
    MonsterCard, PaginationBar      elenco dei mostri
    MonsterHeader, MonsterStats, MonsterAbilityScores,
    MonsterInfoList, MonsterTraitList                 sezioni del dettaglio mostro
  pages/         un componente per ogni pagina
    Home, Login, Register, Compendium, MonsterDetail,
    Character, CharacterForm, DmDashboard, NotFound
  redux/         store e slice (al momento solo l'autenticazione)
```

La pagina `MonsterDetail` si occupa di caricare i dati e li passa ai componenti `Monster*`, che si limitano a mostrarli.

**TODO:** aggiornare con la struttura reale a fine progetto.

## Autore

Davide Comandatore
