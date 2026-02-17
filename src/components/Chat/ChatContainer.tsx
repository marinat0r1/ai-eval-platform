import React, { useRef, useEffect } from 'react';
import type { Message, QueryType } from '../../types';
import { MessageBubble } from './MessageBubble';
import { InputArea } from './InputArea';

interface ChatContainerProps {
    messages: Message[];
    isLoading: boolean;
    onSend: (content: string, queryType: QueryType, metadata?: { deadline?: string; location?: string }) => void;
    onRate: (id: string, value: 'up' | 'down') => void;
    onEdit: (id: string, newContent: string) => void;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
    messages,
    isLoading,
    onSend,
    onRate,
    onEdit
}) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="flex flex-col h-full w-full">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto min-h-0 pt-6">
                <div className="flex flex-col pb-4">
                    {messages.length === 0 && (
                        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400 min-h-[50vh]">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-2xl shadow-sm">✨</div>
                            <h3 className="text-lg font-medium text-slate-700 mb-2">Welcome to AI Evaluator</h3>
                            <p className="max-w-md">Start a conversation to test the API. You can rate and edit responses.</p>
                        </div>
                    )}

                    {messages.map((msg) => (
                        <MessageBubble
                            key={msg.id}
                            message={msg}
                            onRate={onRate}
                            onEdit={onEdit}
                        />
                    ))}

                    {isLoading && (
                        <div className="px-4 py-6 flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs">AI</div>
                            <div className="flex items-center gap-1 h-8">
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area - Sticky at bottom */}
            <div className="sticky bottom-0 z-10">
                <InputArea onSend={onSend} disabled={isLoading} />
            </div>
        </div>
    );
};
