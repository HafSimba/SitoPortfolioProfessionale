# gian/gianluca giaffreda — Portfolio Professionale

Portfolio web personale di **Gianluca Giaffreda** (alias *Gian*): Full Stack Developer, UI/UX Designer e AI Engineer.
Il sito è progettato come un'esperienza interattiva che dimostra le competenze tecniche e creative attraverso l'interfaccia stessa.

---

## Stack Tecnologico

| Categoria | Tecnologia |
|---|---|
| Framework UI | React 19 + TypeScript |
| Build tool | Vite 7 (con SWC) |
| Routing | React Router v7 |
| Animazioni | Framer Motion |
| Sfondo 3D | Three.js + @react-three/fiber + simplex-noise |
| Internazionalizzazione | i18next + react-i18next |
| Smooth scroll | Lenis |
| AI Chat | OpenRouter API (streaming) |
| Deploy | Vercel |
| PWA | vite-plugin-pwa + Workbox |

---

## Struttura del Progetto

```
src/
├── main.tsx              # Entry point — monta AppLayout
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx # Provider globali (tema, AI, router)
│   │   ├── RootLayout.tsx# Shell della pagina (header, footer, canvas WebGL)
│   │   ├── Header.tsx    # Navigazione + toggle tema + switcher lingua
│   │   └── Footer.tsx    # Crediti
│   ├── canvas/
│   │   └── WebGLBackground.tsx  # Forma 3D animata (Three.js)
│   ├── ai/
│   │   └── AIChat.tsx    # Overlay chat con Bittron AI
│   ├── cursor/
│   │   └── CustomCursor.tsx     # Cursore personalizzato
│   └── ui/               # Componenti atomici (Arrow, ecc.)
├── pages/
│   ├── Home.tsx          # Hero con CTA
│   ├── Work.tsx          # Elenco progetti
│   ├── About.tsx         # Biografia e CV
│   └── Contact.tsx       # Email, telefono e social
├── data/
│   ├── projects.ts       # Dati statici dei progetti
│   └── locales/          # Traduzioni (it.json, en.json)
├── services/
│   └── openrouter.ts     # Client streaming per l'AI
├── context/
│   └── AIChatContext.tsx # Stato globale della chat AI
├── hooks/                # useLenis, useTheme, useMousePos
└── utils/                # Animazioni condivise, shape key, ecc.
```

---

## Logica e Funzionamento

### Avvio e Routing

All'avvio, `main.tsx` monta `AppLayout`, che configura:

- **ThemeContext** — gestisce il tema chiaro/scuro (persistito in `localStorage`).
- **AIChatProvider** — stato globale per aprire/chiudere la chat AI e pilotare la pulsazione della forma 3D.
- **BrowserRouter** con due radici di routing: `/` (Italiano) e `/en/` (Inglese). Il prefisso URL viene letto da `RootLayout` per sincronizzare automaticamente la lingua di `i18next`.

### Shell della Pagina (RootLayout)

`RootLayout` è la shell comune a tutte le rotte. Contiene:

1. **WebGLBackground** — renderizzato in lazy loading per non bloccare il bundle iniziale. Riceve tre `ref` aggiornate senza re-render: `themeRef` (tema corrente), `shapeRef` (forma associata alla rotta) e `pulsingRef` (pulsazione durante le richieste AI). La forma 3D cambia aspetto navigando tra le pagine.
2. **CustomCursor** — cursore SVG personalizzato che si ingrandisce sugli elementi con `data-cursor="hover"`.
3. **Header / Footer** — fissi, con navigazione numerata, toggle tema e switcher lingua IT/EN.
4. **AnimatePresence** — gestisce le transizioni di pagina con Framer Motion. Ogni pagina è un componente lazy caricato solo quando richiesto.
5. **AIChat** — overlay montato in lazy loading solo quando `chatOpen` è `true`, per non includere `react-markdown` nel bundle iniziale.

### Sfondo WebGL

`WebGLBackground` utilizza **Three.js** tramite `@react-three/fiber` per disegnare una mesh tridimensionale generativa:

- La geometria viene modulata con **simplex-noise** in un loop `useFrame` per produrre una deformazione organica continua.
- La forma cambia configurazione (scala, velocità, rumore) in base alla rotta attiva, letta da `shapeRef` senza ri-montare il componente.
- Durante le richieste all'AI, `pulsingRef` attiva un effetto di pulsazione sulla mesh.
- Il colore del materiale si adatta al tema chiaro/scuro tramite `themeRef`.

### Internazionalizzazione (i18n)

Le stringhe dell'interfaccia sono gestite con **i18next**. I file di traduzione si trovano in `src/data/locales/`:

- `it.json` — Italiano (lingua predefinita, rotte `/`)
- `en.json` — Inglese (rotte `/en/`)

La lingua viene rilevata automaticamente dal prefisso URL e cambiata con `i18n.changeLanguage()` all'interno di `RootLayout`.

### AI Chat — Bittron

La pagina Home espone un pulsante **"Chatta con Bittron AI"**. Al click:

1. `AIChatProvider` imposta `chatOpen = true`.
2. `RootLayout` monta l'overlay `AIChat` in lazy loading.
3. La Hero della Home esegue un'animazione "fly" (zoom + blur) per cedere spazio alla chat.
4. `AIChat` invia i messaggi a **OpenRouter** tramite `src/services/openrouter.ts`, che gestisce una risposta in **streaming** (Server-Sent Events): ogni chunk ricevuto aggiorna in tempo reale il messaggio visualizzato.
5. L'assistente (`Bittron`) è contestualizzato per rispondere su Gianluca, i suoi progetti e le sue competenze.
6. I link interni generati dall'AI (es. `/work`, `/contact`) vengono intercettati e trasformati in navigazioni React Router, evitando un reload della pagina.

### Tema Chiaro / Scuro

`useTheme` legge e persiste la preferenza in `localStorage`. Il tema viene applicato come attributo `data-theme` sull'elemento `<html>`, e tutte le variabili CSS cambiano di conseguenza tramite `:root[data-theme="dark"]`.

### Smooth Scroll

`useLenis` inizializza **Lenis** per uno scroll fluido e inerziale su tutta la pagina. Viene avviato una sola volta al mount di `RootLayout`.

### PWA

Il progetto è configurato come **Progressive Web App** tramite `vite-plugin-pwa`: genera automaticamente il `manifest.json` e i Service Worker (Workbox) per il caching degli asset statici, permettendo l'installazione del sito come app nativa su mobile e desktop.

---

## Comandi

```bash
# Installazione dipendenze
pnpm install

# Avvio server di sviluppo
pnpm dev

# Build di produzione
pnpm build

# Anteprima della build
pnpm preview

# Linting
pnpm lint
```

---

## Deploy

Il progetto è distribuito su **Vercel**. Il file `vercel.json` configura i rewrite necessari per il routing SPA (tutte le rotte reindirizzano a `index.html`).
