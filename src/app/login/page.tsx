"use client";

import {
    Box,
    Lock,
    Mail,
    Loader2,
    ShieldCheck,
    Globe2
} from "lucide-react";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid credentials. Access denied.");
            } else {
                router.push("/dashboard");
                router.refresh();
            }
        } catch (err) {
            setError("A system error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-float" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-float [animation-delay:2s]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid text-slate-200 dark:text-slate-800/20 opacity-50" />
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="glass-card rounded-[2.5rem] overflow-hidden">
                    <div className="p-8 pb-4 text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-primary rounded-3xl flex items-center justify-center text-primary-foreground shadow-2xl shadow-primary/40 animate-pulse-slow">
                            <Box className="w-9 h-9" />
                        </div>
                        <div className="space-y-1">
                            <h1 className="text-3xl font-black tracking-tight text-gradient">JP Distribution</h1>
                            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                                <Globe2 className="w-3 h-3" /> Partner Nexus Portal
                            </div>
                        </div>
                    </div>

                    <div className="p-8 pt-6 space-y-6">
                        {error && (
                            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm py-3 px-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Corporate Email</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="admin@jp-dist.com"
                                        className="w-full bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between px-1">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Secure Key</label>
                                    <button type="button" className="text-[10px] text-primary hover:underline font-black uppercase tracking-tighter">Forgot Access?</button>
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-primary/40 active:scale-[0.98] disabled:opacity-70 transition-all flex items-center justify-center gap-3 overflow-hidden group"
                            >
                                {isLoading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        Auth & Proceed
                                        <ShieldCheck className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-center gap-4">
                                <span className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800" />
                                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Compliance</span>
                                <span className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800" />
                            </div>
                            <p className="text-center text-[9px] text-muted-foreground leading-relaxed mt-4 uppercase tracking-tighter opacity-80">
                                This system is for authorized personnel only. <br />
                                All sessions are monitored and encrypted with enterprise SSL.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="mt-8 flex justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                    <button className="hover:text-primary transition-colors">Safety Desk</button>
                    <button className="hover:text-primary transition-colors">Privacy Module</button>
                    <button className="hover:text-primary transition-colors">Terminal Ops</button>
                </div>
            </div>
        </div>
    );
}

