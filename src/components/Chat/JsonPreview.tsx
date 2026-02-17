import React from 'react';
import { cn } from '../../lib/utils';

interface JsonPreviewProps {
    data: unknown;
    className?: string;
    label?: string;
}

export const JsonPreview: React.FC<JsonPreviewProps> = ({ data, className, label }) => {
    return (
        <div className={cn("overflow-hidden rounded-lg border border-slate-200 bg-slate-50", className)}>
            {label && (
                <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {label}
                </div>
            )}
            <div className="p-3 overflow-x-auto">
                <pre className="text-xs font-mono text-slate-700 leading-relaxed">
                    {JSON.stringify(data, null, 2)}
                </pre>
            </div>
        </div>
    );
};
