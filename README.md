# Bus Cotral · Frascati ⇄ Grottaferrata (PWA)

Progressive Web App per consultare in tempo reale gli orari e i passaggi dei bus **Cotral** sulla tratta **Frascati Stazione FS (Piazza Marconi, palina `f12858`) ⇄ Grottaferrata (Piazza Tulliano, paline `f12810` / `f12845`)**.

## Stack
- **Frontend**: React + TypeScript + Vite + `vite-plugin-pwa`
- **Backend / Proxy**: Vercel Serverless Function (`api/buses.ts`) verso [Cotral Bus in tempo reale](https://cotralspa.it/bus-in-tempo-reale/) con caching CDN, cache locale e fallback offline

## Sviluppo locale
```bash
npm install
npm run dev
```

## Build di produzione
```bash
npm run build
```

## Deploy su Vercel
Importa la cartella su Vercel: Vite viene rilevato automaticamente per il frontend e `api/buses.ts` come serverless function.
