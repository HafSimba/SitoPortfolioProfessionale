import { createContext, useContext, useState, useRef, type ReactNode } from 'react';

/* ============================================================
   AIChatContext — shared state for chat overlay + shape pulse
   ============================================================ */

interface AIChatCtx {
    chatOpen: boolean;
    openChat: () => void;
    closeChat: () => void;
    /** Ref read inside WebGL render loop — no re-render needed */
    pulsingRef: React.MutableRefObject<boolean>;
    setPulsing: (v: boolean) => void;
}

const AIChatContext = createContext<AIChatCtx>({
    chatOpen: false,
    openChat: () => { },
    closeChat: () => { },
    pulsingRef: { current: false },
    setPulsing: () => { },
});

export function AIChatProvider({ children }: { children: ReactNode }) {
    const [chatOpen, setChatOpen] = useState(false);
    const pulsingRef = useRef(false);

    const openChat = () => setChatOpen(true);
    const closeChat = () => setChatOpen(false);
    const setPulsing = (v: boolean) => { pulsingRef.current = v; };

    return (
        <AIChatContext.Provider value={{ chatOpen, openChat, closeChat, pulsingRef, setPulsing }}>
            {children}
        </AIChatContext.Provider>
    );
}

export const useAIChat = () => useContext(AIChatContext);
