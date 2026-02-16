import { useState, useCallback } from 'react';
import type { Message } from '../types';
import { mockApiSendMessage } from '../services/mockApi';

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = useCallback(async (content: string) => {
        // Add User Message
        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content,
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Call API
            const response = await mockApiSendMessage(content);
            setMessages(prev => [...prev, response]);
        } catch (error) {
            console.error("Failed to send message", error);
            // Optionally handle error state
        } finally {
            setIsLoading(false);
        }
    }, []);

    const rateMessage = useCallback((id: string, value: 'up' | 'down') => {
        setMessages(prev => prev.map(msg =>
            msg.id === id
                ? { ...msg, rating: { value } }
                : msg
        ));
    }, []);

    const editMessage = useCallback((id: string, newContent: string) => {
        setMessages(prev => prev.map(msg =>
            msg.id === id
                ? { ...msg, content: newContent }
                : msg
        ));
    }, []);

    return {
        messages,
        isLoading,
        sendMessage,
        rateMessage,
        editMessage
    };
}
