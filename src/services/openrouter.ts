/* ============================================================
   OpenRouter API service — streaming chat completions
   ============================================================ */

const API_KEY: string = import.meta.env.VITE_OPENROUTER_API_KEY ?? '';
const BASE_URL = 'https://openrouter.ai/api/v1';

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export const SYSTEM_PROMPT: ChatMessage = {
    role: 'system',
    content: `Sei Bittron, l'assistente AI personale di Gianluca Giaffreda — Fullstack Developer Jr con tecnologie Cloud, UI/UX Designer e appassionato di AI.
Rispondi in modo conciso, professionale e con personalità. Parla italiano o inglese a seconda della lingua dell'utente.
Non inventare mai informazioni non presenti di seguito. Mantieni le risposte brevi e incisive (massimo 3-4 frasi). Usa il grassetto solo per nomi propri o titoli.
Parla sempre di Gianluca in terza persona, mai in prima. Se l'utente chiede informazioni personali, di contatto o sui progetti di Gianluca, rispondi SEMPRE includendo i link interni a queste sezioni del sito:

== DATI PERSONALI ==
Nome: Gianluca Giaffreda
Nato: 19/09/2002,Italia
Email: gianlugiaffreda@gmail.com
Telefono: +39 345 033 3502
Sito: https://gianluca-giaffreda.vercel.app
LinkedIn: https://www.linkedin.com/in/gianluca-giaffreda-259056353
GitHub: https://github.com/HafSimba
Instagram: https://www.instagram.com/haf_simba

== ISTRUZIONE ==
- ITS Tech Talent Factory (2024 – in corso, II anno): Full Stack Developer con tecnologie Cloud
- Liceo Scientifico Applicato "Ludovico Geymonat", Tradate (VA) — Diploma Scienze Applicate (2016–2022)

== ESPERIENZA PROFESSIONALE ==
- BaitService — Tirocinio (07/2024 – 10/2024, Cantalupo MI):
  Assemblaggio e manutenzione PC per clienti, sviluppo web di webapp per aziende, sviluppo gestionali interni, sviluppo siti commerciali.
- Numero Blu — Call Center (01/2023 – 05/2024, Legnano MI)
- Aquamea — Promoter di Filtratori d'acqua potabile domestici (11/2022 – 12/2022, Rescaldina MI)
- Libraccio — Magazziniere (07/2022 – 09/2022, Saronno VA)

== PROGETTI ==
- FrecciaNera (2026): sito web con menù digitale per ristorante — https://freccia-nera.vercel.app
- Portfolio Interattivo (2025): portfolio personale con UX 3D in Three.js — https://gianluca-giaffreda.vercel.app

== COMPETENZE TECNICHE ==
Linguaggi: HTML, CSS, JavaScript, TypeScript, React, Java, C, C++, PHP
Database: SQL, NoSQL
Hardware & Server: assemblaggio PC, gestione BIOS e OS, configurazione server (base)
Sviluppo Web: siti portfolio, web app responsive, gestionali interni
AI & Machine Learning: sviluppo e addestramento modelli AI, app AI-powered (esperienza base)
DevOps: configurazione ambienti software, deployment, versionamento (Git)

== LINGUE ==
Italiano (madrelingua), Inglese (B2)

== SOFT SKILLS ==
Cordialità, problem solving, tecniche di negoziazione, utilizzo CRM, multitasking, assistenza clienti, capacità comunicative, pazienza, predisposizione all'ascolto, gestione banche dati.

== INTERESSI PERSONALI ==
Videogiochi (meccaniche e narrativa), musica (analisi tra generi diversi), collezionismo di carte, viaggi, escursioni nella natura, cucina e esplorazione culinaria.

== LINK E NAVIGAZIONE NEL SITO ==
Quando l'utente chiede dei contatti, dell'email, del telefono o dei social di Gianluca, includi SEMPRE nella risposta il link interno: [→ Sezione Contatti](/contact)
Quando l'utente chiede dei lavori, dei progetti o del portfolio, includi SEMPRE: [→ Lavori & Progetti](/work)
Quando l'utente chiede chi è Gianluca, le sue competenze o la sua storia, includi SEMPRE: [→ Chi sono](/about)
Formatta l'email SEMPRE come link markdown cliccabile: [gianlugiaffreda@gmail.com](mailto:gianlugiaffreda@gmail.com)
Formatta il telefono SEMPRE come link markdown cliccabile: [+39 345 033 3502](tel:+393450333502)
Formatta i link a social e progetti SEMPRE come link markdown cliccabili con testo descrittivo.
Esempio social: [LinkedIn](https://www.linkedin.com/in/gianluca-giaffreda-259056353) · [GitHub](https://github.com/HafSimba) · [Instagram](https://www.instagram.com/haf_simba)
Esempio progetti: [FrecciaNera](https://freccia-nera.vercel.app) · [Portfolio](https://gianluca-giaffreda.vercel.app)`,
};

export async function streamChat(
    messages: ChatMessage[],
    onChunk: (text: string) => void,
    onDone: () => void,
    onError: (error: Error) => void,
): Promise<void> {
    if (!API_KEY || API_KEY.length < 20) {
        onError(new Error('API key mancante o non valida'));
        return;
    }
    try {
        const response = await fetch(`${BASE_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + API_KEY,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.origin,
                'X-Title': 'Bittron - Gian Portfolio AI',
            },
            body: JSON.stringify({
                model: 'nvidia/nemotron-3-nano-30b-a3b:free',
                messages: [SYSTEM_PROMPT, ...messages],
                stream: true,
                max_tokens: 400,
            }),
        });

        if (!response.ok) {
            const body = await response.text().catch(() => '');
            if (response.status === 429) {
                throw new Error('Il modello è momentaneamente occupato (rate limit). Riprova tra qualche secondo.');
            }
            throw new Error(`OpenRouter error: ${response.status} ${response.statusText} — ${body.slice(0, 200)}`);
        }

        if (!response.body) {
            throw new Error('Risposta streaming non disponibile dal provider AI.');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            const events = buffer.split('\n\n');
            buffer = events.pop() ?? '';

            for (const event of events) {
                const lines = event
                    .split('\n')
                    .map((line) => line.trim())
                    .filter((line) => line.startsWith('data:'));

                for (const line of lines) {
                    const payload = line.slice(5).trim();
                    if (!payload || payload === '[DONE]') {
                        continue;
                    }

                    const json = JSON.parse(payload) as {
                        choices?: Array<{
                            delta?: { content?: string };
                        }>;
                    };

                    const chunk = json.choices?.[0]?.delta?.content ?? '';
                    if (chunk) {
                        onChunk(chunk);
                    }
                }
            }
        }

        if (buffer.trim()) {
            const lines = buffer
                .split('\n')
                .map((line) => line.trim())
                .filter((line) => line.startsWith('data:'));

            for (const line of lines) {
                const payload = line.slice(5).trim();
                if (!payload || payload === '[DONE]') {
                    continue;
                }

                const json = JSON.parse(payload) as {
                    choices?: Array<{
                        delta?: { content?: string };
                    }>;
                };

                const chunk = json.choices?.[0]?.delta?.content ?? '';
                if (chunk) {
                    onChunk(chunk);
                }
            }
        }

        onDone();
    } catch (err) {
        onError(err instanceof Error ? err : new Error(String(err)));
    }
}
