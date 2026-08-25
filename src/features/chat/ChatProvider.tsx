import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChatContext } from './chat-context';

export function ChatProvider({ children }: { children: ReactNode }) {
    const [chatOpen, setChatOpen] = useState(false);
    const pulsingRef = useRef(false);
    const openChat = useCallback(() => setChatOpen(true), []);
    const closeChat = useCallback(() => setChatOpen(false), []);
    const setPulsing = useCallback((value: boolean) => {
        pulsingRef.current = value;
    }, []);
    const value = useMemo(
        () => ({ chatOpen, openChat, closeChat, pulsingRef, setPulsing }),
        [chatOpen, openChat, closeChat, setPulsing],
    );

    return (
        <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
    );
}
