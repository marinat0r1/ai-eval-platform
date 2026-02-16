import React, { useRef, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputAreaProps {
    onSend: (message: string) => void;
    disabled?: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, disabled }) => {
    const [value, setValue] = useState('');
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
            onSend(value);
            setValue('');
            // Reset height immediately
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    return (
        <div className="w-full bg-white px-4 pb-6 pt-2">
            <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all shadow-sm">
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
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
