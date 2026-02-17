import React, { useState, useMemo } from 'react';
import { User, Bot, Edit2, Check, X, FileJson } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '../../lib/utils';
import type { Message } from '../../types';
import { RatingControl } from './RatingControl';
import { JsonPreview } from './JsonPreview';
import { motion, AnimatePresence } from 'framer-motion';

interface MessageBubbleProps {
    message: Message;
    onRate?: (id: string, value: 'up' | 'down') => void;
    onEdit?: (id: string, newContent: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onRate, onEdit }) => {
    const isUser = message.role === 'user';
    const [isEditing, setIsEditing] = useState(false);
    const [showJson, setShowJson] = useState(false);
    const [editContent, setEditContent] = useState(message.content);

    const jsonContent = useMemo(() => {
        if (isUser) return null;
        try {
            const parsed = JSON.parse(message.content);
            if (parsed && typeof parsed === 'object') {
                return parsed;
            }
        } catch {
            return null;
        }
        return null;
    }, [message.content, isUser]);

    const handleSaveEdit = () => {
        if (onEdit && editContent.trim() !== message.content) {
            onEdit(message.id, editContent);
        }
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setEditContent(message.content);
        setIsEditing(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            layout
            className={cn(
                "flex w-full gap-4 px-4 py-6 group", // Added group for hover effects
                isUser ? "flex-row-reverse bg-transparent" : "bg-white border-b border-slate-50"
            )}
        >
            {/* Avatar */}
            <div className={cn(
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm",
                isUser ? "bg-indigo-600 text-white" : "bg-emerald-600 text-white"
            )}>
                {isUser ? <User size={16} /> : <Bot size={16} />}
            </div>

            {/* Content Area */}
            <div className={cn("flex-1 max-w-[85%] flex flex-col gap-2", isUser && "items-end")}>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                        {isUser ? "You" : "Assistant"}
                    </span>
                    <span className="text-xs text-slate-400">
                        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>

                {isEditing ? (
                    <div className="w-full bg-slate-50 border border-slate-200 rounded-md p-3 shadow-inner">
                        <textarea
                            className="w-full bg-transparent outline-none text-slate-800 resize-none min-h-[100px] text-base font-sans"
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            autoFocus
                        />
                        <div className="flex justify-end gap-2 mt-2">
                            <button onClick={handleCancelEdit} className="p-1 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded transition-colors" title="Cancel">
                                <X size={16} />
                            </button>
                            <button onClick={handleSaveEdit} className="p-1 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded transition-colors" title="Save">
                                <Check size={16} />
                            </button>
                        </div>
                    </div>
                ) : (
                    jsonContent ? (
                        <JsonPreview data={jsonContent} />
                    ) : (
                        <div className={cn(
                            "prose prose-slate max-w-none text-slate-700 leading-7",
                            isUser ? "text-right" : "text-left"
                        )}>
                            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                                pre: ({ node, ...props }) => <div className="not-prose overflow-auto bg-slate-100 p-2 rounded-md"><pre {...props} /></div>,
                                code: ({ node, ...props }) => <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded text-sm font-mono" {...props} />
                            }}>
                                {message.content}
                            </ReactMarkdown>
                        </div>
                    )
                )}


                {/* Actions (Only for Assistant) */}
                {!isUser && !isEditing && (
                    <div className="flex items-center gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <RatingControl
                            rating={message.rating}
                            onRate={(val) => onRate?.(message.id, val)}
                        />
                        <div className="h-4 w-px bg-slate-200 mx-1" />
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-md hover:bg-slate-50 transition-colors"
                            title="Edit response"
                        >
                            <Edit2 size={14} />
                        </button>
                        <button
                            onClick={() => setShowJson(!showJson)}
                            className={cn(
                                "text-slate-400 hover:text-slate-600 p-1.5 rounded-md hover:bg-slate-50 transition-colors",
                                showJson && "text-indigo-500 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-600"
                            )}
                            title="View Raw Message Payload"
                        >
                            <FileJson size={14} />
                        </button>
                    </div>
                )}

                {/* JSON Preview */}
                <AnimatePresence>
                    {showJson && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="w-full overflow-hidden"
                        >
                            <div className="pt-2">
                                <div className="flex items-center justify-between text-xs text-slate-500 mb-1 px-1">
                                    <span>Raw Message Payload</span>
                                    <button onClick={() => setShowJson(false)} className="hover:text-slate-700"><X size={12} /></button>
                                </div>
                                <JsonPreview data={message} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div >
    );
};
