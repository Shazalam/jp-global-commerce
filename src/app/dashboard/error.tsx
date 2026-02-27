'use client';

import { useEffect } from 'react';
import { RefreshCcw } from 'lucide-react';

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="h-[calc(100vh-16rem)] flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6">
                <RefreshCcw className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Something went wrong</h2>
            <p className="text-muted-foreground mt-2 max-w-md">
                We encountered an error while loading the dashboard. This has been logged and we're looking into it.
            </p>
            <button
                onClick={() => reset()}
                className="mt-8 bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium shadow-lg hover:opacity-90 transition-opacity flex items-center gap-2"
            >
                Try again
            </button>
        </div>
    );
}
