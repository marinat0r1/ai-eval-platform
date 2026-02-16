import type { Message } from "../types";

export const mockApiSendMessage = async (userMessage: string): Promise<Message> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: crypto.randomUUID(),
                role: 'assistant',
                content: `This is a simulated response to: "${userMessage}".\n\nI can verify that your request was received. In a real application, this would be the response from your AI model.`,
                timestamp: Date.now(),
                metadata: {
                    model: 'gpt-mock-4',
                    latency: '1200ms',
                    tokens: userMessage.length + 50
                }
            });
        }, 1500 + Math.random() * 1000); // Random delay 1.5s - 2.5s
    });
};
