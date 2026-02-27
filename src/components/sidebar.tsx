"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Box,
    LayoutDashboard,
    Settings,
    ShoppingCart,
    Users,
    X,
    ShieldCheck,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
    { name: "Terminal Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Inventory Hub", href: "/dashboard/inventory", icon: Box },
    { name: "Trade Orders", href: "/dashboard/orders", icon: ShoppingCart },
    { name: "Partner Network", href: "/dashboard/users", icon: Users },
    { name: "System Config", href: "/dashboard/api-settings", icon: Settings },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    className?: string;
}

export function Sidebar({ isOpen, onClose, className }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className={cn(
            "fixed inset-y-0 left-0 z-50 w-72 glass border-r-0 transition-transform duration-500 lg:static lg:translate-x-0 shadow-2xl lg:shadow-none",
            isOpen ? "translate-x-0" : "-translate-x-full",
            className
        )}>
            <div className="flex flex-col h-full uppercase tracking-tighter">
                <div className="p-8 pb-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-[1rem] flex items-center justify-center text-primary-foreground shadow-xl shadow-primary/40">
                            <Box className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-gradient leading-none">JP NEXUS</h1>
                            <p className="text-[9px] text-muted-foreground uppercase tracking-[0.2em] mt-1 font-black opacity-60">Operations Unit</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={onClose}
                                className={cn(
                                    "flex items-center justify-between px-5 py-4 text-[11px] font-black uppercase tracking-widest rounded-2xl transition-all group overflow-hidden relative",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20"
                                        : "hover:bg-slate-100 dark:hover:bg-white/5 text-muted-foreground/60 hover:text-foreground"
                                )}
                            >
                                <div className="flex items-center gap-4 relative z-10 transition-transform group-hover:translate-x-1 duration-300">
                                    <link.icon className={cn(
                                        "w-5 h-5 transition-all",
                                        isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
                                    )} />
                                    {link.name}
                                </div>
                                {isActive && <ChevronRight className="w-4 h-4 relative z-10 animate-pulse" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-6">
                    <div className="p-5 glass-card rounded-3xl border-0 shadow-2xl shadow-indigo-500/5 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-primary-foreground font-black text-lg shadow-lg">
                                AD
                            </div>
                            <div className="overflow-hidden space-y-0.5">
                                <p className="text-[11px] font-black leading-none truncate uppercase tracking-widest">Admin Control</p>
                                <p className="text-[9px] text-muted-foreground/60 truncate lowercase font-bold">Primary Authority</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-xl w-fit">
                            <ShieldCheck className="w-3 h-3" /> System Verified
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}

