import { createContext, useContext, type RefObject } from 'react';

export interface ChatContextValue {
    chatOpen: boolean;
    openChat: () => void;
    closeChat: () => void;
    pulsingRef: RefObject<boolean>;
    setPulsing: (value: boolean) => void;
}

export const ChatContext = createContext<ChatContextValue | null>(null);

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) throw new Error('useChat must be used within ChatProvider');
    return context;
}
