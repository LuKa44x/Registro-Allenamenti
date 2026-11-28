# Registro allenamenti

App per tenere traccia degli esercizi di calisthenics: aggiungi esercizi, cercali, filtrali, ordinali, segnali come completati e guarda il riepilogo.
Progetto di studio per consolidare React e TypeScript, costruito a piccoli passi.

## Tecnologie

React, TypeScript e Vite. Nessuna libreria di stato o di interfaccia: solo React.

## Funzionalità

- **Form controllato** per aggiungere un esercizio, con validazione e messaggi di errore.
- **Ricerca per nome**, **filtro per gruppo** (push, pull, core, power) e **filtro per stato** (tutti, da fare, completati). I filtri valgono insieme.
- **Ordinamento** per inserimento, nome o serie, in senso crescente o decrescente.
- **Riepilogo**: totale esercizi, completati, ripetizioni totali, tempo di tenuta totale (le isometrie) e conteggio per gruppo.
- **Messaggi distinti** per "nessun esercizio" e "nessun risultato con questi filtri", con il pulsante per azzerare i filtri.
- **Accessibilità di base**: label su ogni campo, nomi accessibili sui checkbox, `role="alert"` per gli errori e `role="status"` per i messaggi di lista vuota.

## Struttura

```
src/
├── components/
│   ├── ExerciseForm.tsx      # form con bozza locale e validazione
│   ├── ExerciseItem.tsx      # una card
│   ├── ExerciseList.tsx
│   ├── ExerciseToolbar.tsx   # ricerca, filtri e ordinamento (senza stato proprio)
│   └── Summary.tsx
├── data/
│   └── initialExercises.ts   # dati di partenza
├── utils/
│   ├── exercise.ts           # filtro, ordinamento e statistiche (funzioni pure)
│   └── validation.ts
├── constants.ts              # valori ammessi ed etichette (fonte unica)
├── types.ts
└── App.tsx                   # stato dell'applicazione
```

## Scelte tecniche

- **Stato minimo, il resto è derivato.** In `App` ci sono solo la lista, i filtri e l'ordinamento. La lista visibile, i totali e i conteggi si calcolano a ogni render: niente stati duplicati da tenere allineati.
- **Aggiornamenti immutabili e per id.** Aggiungere, rimuovere e completare creano un array nuovo con la forma a funzione (`setX((prev) => ...)`). Dopo filtri e ordinamento la posizione a schermo non coincide con quella nell'array, quindi le azioni usano l'id.
- **Dove sta lo stato.** La bozza del form vive nel form, perché la usa solo lui. `App` riceve solo l'esercizio finito.
- **Componenti controllati.** La barra dei filtri non ha stato proprio e comunica solo i campi che cambiano (`Partial<...>`).
- **Una sola fonte per i valori ammessi.** I gruppi, le modalità, gli stati e i criteri di ordinamento sono array `as const`: da lì derivano i tipi, le `<option>` dei menu e le etichette. Le etichette sono `Record<..., string>`, quindi dimenticarne una è un errore di compilazione.
- **Funzioni pure per la logica.** Filtro, ordinamento e statistiche stanno in `utils/exercise.ts`, fuori dai componenti. L'ordinamento lavora su una copia, perché `sort()` modifica l'array su cui è chiamato.
- **Nessun `useMemo`.** Con poche decine di elementi ricalcolare costa meno che memorizzare: si aggiunge dopo aver misurato un problema vero.

## Limiti noti

- I dati sono in memoria e si perdono al refresh.
- Non si possono modificare gli esercizi già inseriti, solo eliminarli.
- Negli esercizi salvati ripetizioni e secondi sono stringhe opzionali, quindi il tipo permette stati senza senso (nessuno dei due valori, o tutti e due). Da sostituire con un'unione discriminata.
- Non ci sono test automatici.

## Avvio

Serve [Node.js](https://nodejs.org).

```bash
npm install
npm run dev
```

Per la build di produzione: `npm run build`.

## Note sul processo

Il progetto è stato sviluppato come percorso di studio con l'assistenza di Claude (spiegazioni, revisioni del codice e alcune parti scritte insieme e poi riviste).
