import Link from "next/link";
import {
    ArrowRight,
    Box,
    Globe2,
    ShieldCheck,
    Zap,
    BarChart3,
    Truck,
    LayoutDashboard,
    Cpu,
    Lock
} from "lucide-react";
import { auth } from "@/auth";

export default async function LandingPage() {
    const session = await auth();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans selection:bg-primary/30">
            {/* Dynamic Background */}
            <div className="fixed inset-0 pointer-events-none opacity-40 dark:opacity-20 z-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/20 to-transparent blur-3xl opacity-50" />
                <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] animate-float" />
                <div className="absolute inset-0 bg-grid text-slate-900/5 dark:text-white/5 bg-[size:30px_30px]" />
            </div>

            {/* Navigation */}
            <nav className="h-24 flex items-center justify-between px-8 lg:px-12 glass sticky top-0 z-50 border-b-0 shadow-none">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground shadow-2xl shadow-primary/40 animate-pulse-slow">
                        <Box className="w-7 h-7" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tighter text-gradient leading-none">JP DISTRIBUTION</h1>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-[0.3em] font-black mt-1">Global Commerce Nexus</p>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-10">
                    <NavGuestLink href="#features">Solutions</NavGuestLink>
                    <NavGuestLink href="#architecture">API Hub</NavGuestLink>
                    <NavGuestLink href="#network">Network</NavGuestLink>
                    <div className="h-6 w-[1px] bg-border/50 mx-2" />
                    {session ? (
                        <Link
                            href="/dashboard"
                            className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-3"
                        >
                            Nexus Terminal <LayoutDashboard className="w-4 h-4" />
                        </Link>
                    ) : (
                        <Link
                            href="/login"
                            className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-3"
                        >
                            Partner Login <ArrowRight className="w-4 h-4 underline-offset-4" />
                        </Link>
                    )}
                </div>
            </nav>

            <main className="flex-1 relative z-10">
                {/* Hero Section */}
                <section className="relative py-24 lg:py-40 px-8">
                    <div className="max-w-6xl mx-auto text-center space-y-12">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/50 dark:bg-white/5 backdrop-blur-md border border-white/20 rounded-full shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">Next-Gen Supply Chain Ops</span>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-6 duration-700">
                                Global <span className="text-gradient">Wholesale</span> <br />
                                <span className="italic font-serif font-light text-primary tracking-normal">Redefined.</span>
                            </h2>
                            <p className="text-xl md:text-2xl text-muted-foreground/80 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
                                Orchestrate international logistics, inventory synching, and wholesale
                                distribution through a unified API-first commerce engine.
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                            <Link
                                href="/login"
                                className="w-full md:w-auto px-10 py-5 bg-primary text-primary-foreground rounded-3xl font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:-translate-y-1 hover:shadow-primary/50 transition-all flex items-center justify-center gap-4 text-sm"
                            >
                                Get Enterprise Access <ArrowRight className="w-5 h-5" />
                            </Link>
                            <button className="w-full md:w-auto px-10 py-5 glass rounded-3xl font-black uppercase tracking-widest hover:bg-white/80 dark:hover:bg-white/10 transition-all text-sm active:scale-95">
                                Explore Capabilities
                            </button>
                        </div>
                    </div>
                </section>

                {/* Feature Grid */}
                <section id="features" className="py-32 px-8">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
                        <FeatureCard
                            icon={Globe2}
                            title="Global Fulfillment"
                            description="Direct injection into 40+ international regional hubs with real-time customs automation."
                            delay="0ms"
                        />
                        <FeatureCard
                            icon={Lock}
                            title="Military-Grade Security"
                            description="Multi-layer SOC2 Type II compliant backend with hardware-level encryption protocols."
                            delay="100ms"
                        />
                        <FeatureCard
                            icon={Cpu}
                            title="Intelligent Sync"
                            description="Proprietary 'Nexus-Pulse' algorithm for sub-second inventory synchronization across storefronts."
                            delay="200ms"
                        />
                    </div>
                </section>

                {/* Architecture Preview */}
                <section id="architecture" className="py-32 px-8 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
                        <div className="flex-1 space-y-10">
                            <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mb-2 shadow-inner">
                                <Zap className="w-8 h-8 fill-primary" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-5xl font-black tracking-tighter leading-none">Headless. <br />Decoupled. <br /><span className="text-primary italic font-serif font-light tracking-normal">Infinite.</span></h3>
                                <p className="text-lg md:text-xl text-muted-foreground/80 leading-relaxed font-medium">
                                    Why settle for monolithic? Connect your custom frontend,
                                    ERP, or mobile apps using our ultra-low latency GraphQL endpoints.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <CheckItem text="Real-time Webhooks" />
                                <CheckItem text="GraphQL / REST / gRPC" />
                                <CheckItem text="Inventory Edge Sync" />
                                <CheckItem text="Advanced Rate Limiting" />
                            </div>
                        </div>
                        <div className="flex-1 w-full bg-slate-950 border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_0_100px_-20px_rgba(59,130,246,0.3)] group">
                            <div className="h-12 bg-white/5 border-b border-white/5 flex items-center px-6 gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/30" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/30" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
                                <div className="ml-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">JP-Dist-API-Console</div>
                            </div>
                            <div className="p-10">
                                <pre className="text-xs md:text-sm text-blue-400 font-mono leading-relaxed group-hover:text-blue-300 transition-colors">
                                    <span className="text-pink-500">const</span> <span className="text-sky-400">nexus</span> = <span className="text-pink-500">await</span> <span className="text-sky-400">JP_Nexus</span>.connect({`{`}
                                    apiKey: <span className="text-emerald-400">'JP_LIVE_XXX'</span>,
                                    region: <span className="text-emerald-400">'GLOBAL_EDGE'</span>
                                    {`}`});

                                    <span className="text-slate-500">// Stream real-time stock levels</span>
                                    <span className="text-sky-400">nexus</span>.on(<span className="text-emerald-400">'stock_update'</span>, (<span className="text-orange-400">sku</span>) ={`>`} {`{`}
                                    <span className="text-pink-500">const</span> level = <span className="text-sky-400">nexus</span>.getInventory(<span className="text-orange-400">sku</span>);
                                    <span className="text-sky-400">UI</span>.update(level);
                                    {`}`});
                                </pre>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="py-20 border-t border-slate-200 dark:border-white/5 bg-white/50 dark:bg-black/20 backdrop-blur-md px-8 lg:px-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex flex-col items-center md:items-start gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                                <Box className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-black tracking-tighter uppercase">JP Distribution</span>
                        </div>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-2 px-1">Global Commerce Nexus</p>
                    </div>

                    <div className="flex gap-12">
                        <FooterCol title="Systems" links={["API Status", "Documentation", "Edge Nodes"]} />
                        <FooterCol title="Compliance" links={["Privacy", "Safety", "IP Log"]} />
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground opacity-50">
                        © {new Date().getFullYear()} JP DISTRIBUTION NEXUS. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                        <span className="hover:text-primary cursor-pointer transition-colors">v1.2.0 Stable</span>
                        <span className="hover:text-primary cursor-pointer transition-colors">SSL Encrypted</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function NavGuestLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition-all hover:translate-y-[-1px] active:translate-y-0">
            {children}
        </Link>
    );
}

function FeatureCard({ icon: Icon, title, description, delay }: any) {
    return (
        <div
            className="glass-card rounded-[3rem] p-10 hover:shadow-2xl hover:shadow-primary/10 transition-all group animate-in fade-in slide-in-from-bottom-8 duration-1000"
            style={{ animationDelay: delay }}
        >
            <div className="w-16 h-16 bg-primary/5 rounded-[1.75rem] flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
                <Icon className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-black tracking-tighter mb-4 text-gradient">{title}</h4>
            <p className="text-muted-foreground font-medium leading-relaxed">{description}</p>
        </div>
    );
}

function CheckItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-4 group">
            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
        </div>
    );
}

function FooterCol({ title, links }: { title: string, links: string[] }) {
    return (
        <div className="space-y-6">
            <h5 className="text-[11px] font-black uppercase tracking-[0.3em] text-foreground">{title}</h5>
            <ul className="space-y-3">
                {links.map(link => (
                    <li key={link}>
                        <Link href="#" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{link}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

