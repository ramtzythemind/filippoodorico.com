# filippoodorico.com

Personal developer portfolio — Next.js 16 (App Router, RSC), Tailwind CSS v4, Motion.

## Dev

```bash
npm install
npm run dev
```

## Contenuti

- `src/data/profile.ts` — bio, email, progetti in evidenza, stack, principi.
- `src/lib/github.ts` — dati live da GitHub (profilo, repo, linguaggi, roadmap letta dal README, contributi).

La home è statica con ISR. **Ogni nuova repo pubblica compare da sola** nella sezione
Open source: entro 10 minuti con `GITHUB_TOKEN`, entro un'ora senza.

- Escluse in automatico: fork, repo archiviate e la repo del README di profilo.
- Per nascondere una repo pubblica: aggiungile il topic GitHub `portfolio-hide`.
- Descrizione e topic della repo diventano testo e tag della card: compilali su GitHub.
- La roadmap di CurveDB si aggiorna spuntando le checkbox `- [x]` nel suo README.

## Variabili d'ambiente

Vedi `.env.example`. `GITHUB_TOKEN` è opzionale: senza, il grafico dei contributi non viene mostrato.

## Scorciatoie

`⌘K` / `Ctrl+K` apre la command palette.
