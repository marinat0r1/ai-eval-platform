import React from 'react';
import { cn } from '../../lib/utils';

interface MainLayoutProps {
    children: React.ReactNode;
    className?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, className }) => {
    return (
        <div className="min-h-screen w-full bg-slate-50 flex justify-center">
            <div className={cn(
                "w-full max-w-3xl bg-white min-h-screen shadow-sm border-x border-slate-100 flex flex-col relative",
                className
            )}>
                {children}
            </div>
        </div>
    );
};
