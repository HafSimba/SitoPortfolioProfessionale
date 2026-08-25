# Portfolio di Gianluca Giaffreda

Portfolio bilingue in React con sfondo 3D contestuale e chat AI Bittron. Il sito è pubblicato su Vercel e usa TypeScript, Vite, React Router, Framer Motion, Three.js, i18next e Lenis.

## Avvio

```bash
pnpm install
pnpm dev
```

Verifiche prima del deploy:

```bash
pnpm lint
pnpm build
```

La chat richiede `VITE_OPENROUTER_API_KEY`; il formato è documentato in `.env.example`.

## Struttura

```text
src/
├── app/                    composizione dell'app e routing
├── components/             UI condivisa, layout, cursore e canvas 3D
│   └── canvas/sculptures/  una figura 3D per file
├── data/locales/           traduzioni italiane e inglesi
├── features/
│   ├── chat/               stato, interfaccia e client OpenRouter
│   ├── theme/              tema persistente e relativo contesto
│   └── work/               dati, tipi e componenti dei progetti
├── hooks/                  comportamento condiviso indipendente dal dominio
├── pages/                  schermate collegate alle rotte
├── styles/                 stile globale e design token
└── utils/                  funzioni pure condivise
```

## Responsabilità principali

- `src/app/App.tsx`: provider globali, lazy loading delle pagine e albero delle rotte `/` e `/en`.
- `src/app/AppShell.tsx`: shell comune con header, footer, transizioni, WebGL e chat caricati su richiesta.
- `src/components/canvas/WebGLBackground.tsx`: scena, luci e canvas React Three Fiber.
- `src/components/canvas/SectionSculptures.tsx`: materiali, transizioni e disposizione delle figure per sezione.
- `src/components/canvas/sculptures/*`: geometria e cleanup GPU di ogni singola figura.
- `src/components/layout/Header.tsx`: navigazione responsive, lingua e tema.
- `src/features/chat/AIChat.tsx`: stato locale e flusso dell'interfaccia chat.
- `src/features/chat/openrouter.ts`: richiesta e parsing dello stream SSE di OpenRouter.
- `src/features/chat/MessageContent.tsx`: rendering Markdown e navigazione dei link restituiti da Bittron.
- `src/features/theme/ThemeProvider.tsx`: lettura, migrazione e persistenza del tema.
- `src/features/work/projects.ts`: unica fonte dei dati dei progetti.
- `src/utils/locale.ts`: trasformazioni pure tra rotte italiane e inglesi.
- `src/utils/shapeKey.ts`: associa ogni rotta alla figura 3D corretta.

I CSS Module restano accanto al componente che descrivono. Non sono presenti barrel file: gli import puntano direttamente al modulo responsabile.

## Routing e caricamento

Le pagine sono divise in chunk tramite `React.lazy`. Three.js, Lenis, React Markdown e la chat vengono caricati solo quando servono. La lingua deriva dall'URL; `/` usa l'italiano e `/en` l'inglese. `vercel.json` mantiene funzionanti le rotte SPA durante accessi diretti e refresh.

## Deploy

Vercel esegue la build dal repository. Prima della pubblicazione verificare che lint e build siano verdi e che la variabile OpenRouter sia configurata nell'ambiente corretto.
