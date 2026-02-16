import React from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { Rating } from '../../types';

interface RatingControlProps {
    rating?: Rating;
    onRate: (value: 'up' | 'down') => void;
    className?: string;
}

export const RatingControl: React.FC<RatingControlProps> = ({ rating, onRate, className }) => {
    return (
        <div className={cn("flex items-center gap-1", className)}>
            <button
                onClick={() => onRate('up')}
                className={cn(
                    "p-1.5 rounded-md transition-colors hover:bg-slate-100",
                    rating?.value === 'up' ? "text-green-600 bg-green-50 hover:bg-green-100" : "text-slate-400"
                )}
                title="Good response"
            >
                <ThumbsUp size={14} />
            </button>
            <button
                onClick={() => onRate('down')}
                className={cn(
                    "p-1.5 rounded-md transition-colors hover:bg-slate-100",
                    rating?.value === 'down' ? "text-red-600 bg-red-50 hover:bg-red-100" : "text-slate-400"
                )}
                title="Bad response"
            >
                <ThumbsDown size={14} />
            </button>
        </div>
    );
};
