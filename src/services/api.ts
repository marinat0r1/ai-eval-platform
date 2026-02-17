import type { Message, ApiRequest } from '../types';

const API_URL = import.meta.env.VITE_API_URL || '';

export class ApiError extends Error {
    status: number;
    constructor(status: number, message: string) {
        super(message);
        this.status = status;
        this.name = 'ApiError';
    }
}

export const apiService = {
    async sendMessage(request: ApiRequest): Promise<Message> {
        try {
            const response = await fetch(`${API_URL}/process`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new ApiError(response.status, errorData.detail || 'Failed to send message');
            }

            const data = await response.json();

            // Transform API response to Message format
            return {
                id: crypto.randomUUID(),
                role: 'assistant',
                content: typeof data.output === 'string' ? data.output : JSON.stringify(data.output, null, 2),
                timestamp: Date.now(),
                metadata: {
                    raw_response: data
                }
            };
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }
};
