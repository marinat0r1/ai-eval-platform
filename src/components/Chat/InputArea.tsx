import React, { useRef, useEffect, useState } from 'react';
import { ArrowUp, MessageSquare, Tag } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { QueryType } from '../../types';

interface InputAreaProps {
    onSend: (message: string, queryType: QueryType) => void;
    disabled?: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, disabled }) => {
    const [value, setValue] = useState('');
    const [queryType, setQueryType] = useState<QueryType>('question');

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustHeight = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    };

    useEffect(() => {
        adjustHeight();
    }, [value]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleSend = () => {
        if (value.trim() && !disabled) {
            onSend(value, queryType);
            setValue('');
            // Reset height immediately
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    return (
        <div className="w-full bg-white px-4 pb-6 pt-2">
            <div className="flex gap-2 mb-2">
                <button
                    onClick={() => setQueryType('question')}
                    className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        queryType === 'question'
                            ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                >
                    <MessageSquare size={14} />
                    Question
                </button>
                <button
                    onClick={() => setQueryType('offer')}
                    className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        queryType === 'offer'
                            ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                >
                    <Tag size={14} />
                    Offer
                </button>
            </div>

            {queryType === 'offer' && (
                <div className="mb-3 px-1">
                    <p className="text-xs text-slate-500">
                        Please provide the details of your offer directly in the message below.
                    </p>
                </div>
            )}

            <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all shadow-sm">
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={queryType === 'offer' ? "Describe the job offer..." : "Type your question..."}
                    disabled={disabled}
                    rows={1}
                    className="w-full bg-transparent border-none focus:ring-0 resize-none py-1 max-h-[200px] text-slate-800 placeholder:text-slate-400"
                />
                <button
                    onClick={handleSend}
                    disabled={!value.trim() || disabled}
                    className={cn(
                        "p-2 rounded-xl transition-all mb-0.5",
                        value.trim() && !disabled
                            ? "bg-slate-900 text-white hover:bg-slate-800 shadow-md"
                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    )}
                >
                    <ArrowUp size={18} strokeWidth={2.5} />
                </button>
            </div>
            <div className="text-center mt-2">
                <p className="text-xs text-slate-400">
                    AI can make mistakes. Please check important info.
                </p>
            </div>
        </div>
    );
};
