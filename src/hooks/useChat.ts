import { useState, useCallback } from 'react';
import type { Message, QueryType } from '../types';
import { apiService } from '../services/api';

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = useCallback(async (content: string, queryType: QueryType = 'question') => {
        // Add User Message
        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            content,
            timestamp: Date.now(),
            metadata: {
                queryType
            }
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Call API
            const response = await apiService.sendMessage({
                query_type: queryType,
                content
            });
            setMessages(prev => [...prev, response]);
        } catch (error) {
            console.error("Failed to send message", error);
            // Add error notification message
            const errorMessage: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: "Sorry, I encountered an error communicating with the server.",
                timestamp: Date.now()
            };
            setMessages(prev => [...prev, errorMessage]);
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
