export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export interface DisplayMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    streaming?: boolean;
}
