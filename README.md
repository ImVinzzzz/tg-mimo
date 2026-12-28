# TG Mimo

Gioco a squadre da 2 persone: il mimo legge il titolo sullo schermo e lo mima, il giornalista dà le spalle allo schermo e lo indovina.

## Avvio in locale

Serve Node.js 22.12 o successivo.

```bash
npm install
npm run dev
```

## Pubblicazione su Vercel

1. Carica questa cartella in un repository GitHub.
2. Su Vercel scegli **Add New > Project** e importa il repository.
3. Vercel riconosce Vite da solo (build `npm run build`, cartella `dist`): premi **Deploy**.

## Personalizzazione

- `src/data/notizie.json`: i titoli da mimare. Uno per riga, meglio sotto i 50 caratteri.
- `src/data/squadre.json`: nomi e colori delle squadre.
- `src/data/sottopancia.json`: le battute che scorrono in basso.

I titoli già usciti non si ripetono finché il mazzo non è finito, nemmeno nella partita successiva. Partita e preferenze restano salvate nel browser.
