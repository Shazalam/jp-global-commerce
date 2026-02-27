"use client"

import { LogOut, Sun, Moon, User, Menu, Bell, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";

interface TopHeaderProps {
    onMenuClick?: () => void;
}

export function TopHeader({ onMenuClick }: TopHeaderProps) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <header className="h-20 border-b-0 glass flex items-center justify-between px-8 sticky top-0 z-30 shadow-none">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />
                </div>
            </header>
        );
    }

    return (
        <header className="h-20 border-b-0 glass flex items-center justify-between px-8 sticky top-0 z-30 shadow-none">
            <div className="flex items-center gap-6">
                <button
                    onClick={onMenuClick}
                    className="p-3 hover:bg-slate-100 dark:hover:bg-white/5 rounded-2xl lg:hidden transition-all active:scale-95"
                >
                    <Menu className="w-6 h-6" />
                </button>

                {/* Search Bar */}
                <div className="hidden md:flex items-center gap-3 px-4 py-2.5 bg-slate-100 dark:bg-white/5 border border-transparent focus-within:border-primary/20 focus-within:bg-white dark:focus-within:bg-black/20 rounded-2xl w-80 transition-all group">
                    <Search className="w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <input
                        type="text"
                        placeholder="Search Nexus Terminal..."
                        className="bg-transparent border-none text-[11px] font-black uppercase tracking-widest focus:outline-none w-full placeholder:text-muted-foreground/40"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-white/5">
                    <HeaderAction
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        title="Toggle Theme"
                    >
                        {theme === "dark" ? <Sun className="w-4 h-4 text-yellow-500 animate-in spin-in-180 duration-500" /> : <Moon className="w-4 h-4 text-indigo-500 animate-in spin-in-180 duration-500" />}
                    </HeaderAction>
                    <HeaderAction title="Notifications">
                        <div className="relative">
                            <Bell className="w-4 h-4" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-slate-900" />
                        </div>
                    </HeaderAction>
                </div>

                <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/5 mx-1" />

                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest py-2.5 px-5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-2xl transition-all group">
                        <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
                            <User className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <span className="hidden lg:inline">Account</span>
                    </button>
                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="p-3 hover:bg-destructive/10 text-destructive rounded-2xl transition-all group active:scale-95"
                        title="Sign Out"
                    >
                        <LogOut className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </header>
    );
}

function HeaderAction({ children, onClick, title }: { children: React.ReactNode, onClick?: () => void, title?: string }) {
    return (
        <button
            onClick={onClick}
            className="p-2.5 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all active:scale-90 shadow-none hover:shadow-lg hover:shadow-black/5"
            title={title}
        >
            {children}
        </button>
    );
}

