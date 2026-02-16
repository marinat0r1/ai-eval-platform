export type MessageRole = 'user' | 'assistant';

export interface Rating {
    value: 'up' | 'down' | null;
    reason?: string;
}

export interface Message {
    id: string;
    role: MessageRole;
    content: string;
    timestamp: number;
    rating?: Rating;
    metadata?: Record<string, unknown>; // For JSON payloads
}

export interface ChatState {
    messages: Message[];
    isLoading: boolean;
}
