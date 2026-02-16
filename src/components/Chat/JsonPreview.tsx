import React from 'react';
import { cn } from '../../lib/utils';
import type { Message } from '../../types';

interface JsonPreviewProps {
    data: Message;
    className?: string;
}

export const JsonPreview: React.FC<JsonPreviewProps> = ({ data, className }) => {
    return (
        <div className={cn("text-xs font-mono bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto", className)}>
            <pre>
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
};
