# Campaign Manager D&D

> Bozza iniziale del README. Le parti segnate con **TODO** vanno completate man mano che il progetto avanza.

## Panoramica

Applicazione web in React per gestire campagne di Dungeons & Dragons 5a edizione. Permette di consultare un Compendium di mostri e incantesimi, creare i propri personaggi e, per chi fa da Dungeon Master, organizzare campagne e sessioni.

Il progetto è stato realizzato per il corso di Frontend Programming di Epicode e dimostra l'uso di React, Redux con Thunk, React Router, chiamate ad API esterne e form controllati con validazione.

## Funzionalità

- [ ] Consultazione del Compendium (mostri e incantesimi) con filtri e paginazione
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

| Percorso                       | Pagina                                                                                                            | Accesso                                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `/`                            | Home: introduzione, percorsi principali e mostro casuale                                                          | Tutti                                    |
| `/login`                       | Login                                                                                                             | Visitatori                               |
| `/register`                    | Registrazione                                                                                                     | Visitatori                               |
| `/compendium`                  | Elenco di mostri e incantesimi con filtri e paginazione                                                           | Tutti                                    |
| `/compendium/:category/:index` | Dettaglio di un mostro o di un incantesimo                                                                        | Tutti                                    |
| `/characters`                  | I miei personaggi                                                                                                 | Utenti loggati                           |
| `/characters/new`              | Creazione di un personaggio (e modifica, riusando lo stesso form)                                                 | Utenti loggati                           |
| `/dm`                          | Dashboard del DM                                                                                                  | Solo DM                                  |
| `/campaign/:id`                | Dettaglio campagna: comandi di gestione per il DM proprietario, sola consultazione per i giocatori della campagna | Utenti loggati con accesso alla campagna |
| `*`                            | Pagina 404                                                                                                        | Tutti                                    |

**TODO:** aggiornare con i percorsi reali quando le rotte sono definite.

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

| Variabile              | Descrizione                     | Esempio                            |
| ---------------------- | ------------------------------- | ---------------------------------- |
| `VITE_DND_API_URL`     | Indirizzo base della D&D 5e API | `https://www.dnd5eapi.co/api/2014` |
| `VITE_JSON_SERVER_URL` | Indirizzo di JSON Server        | `http://localhost:3001`            |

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

## Struttura del progetto

```
src/
  assets/        immagini e font
  components/    componenti riutilizzabili
  pages/         una componente per ogni pagina
  redux/         store e slice

```

**TODO:** aggiornare con la struttura reale a fine progetto.

## Autore

Davide Comandatore
