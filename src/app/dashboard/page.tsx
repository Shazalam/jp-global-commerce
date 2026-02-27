"use client";

import {
    ArrowUpRight,
    Box,
    PackageCheck,
    Users,
    TrendingUp,
    Activity,
    History,
    Calendar,
    Filter,
    Download
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const data = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4200 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 6390 },
    { name: 'Jul', revenue: 3490 },
];

export default function DashboardPage() {
    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tighter text-gradient leading-none">System Overview</h1>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Global Node Performance
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-5 py-2.5 glass-card rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white dark:hover:bg-white/10 transition-all flex items-center gap-2">
                        <Filter className="w-3.5 h-3.5" /> Configure View
                    </button>
                    <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center gap-2 group">
                        <Download className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" /> Export Report
                    </button>
                </div>
            </div>

            {/* Stat Grid */}
            <div className="grid gap-6 md:grid-cols-3">
                <StatCard
                    title="Total Inventory SKU"
                    value="1,284"
                    icon={Box}
                    trend="+12% Gain"
                    color="blue"
                />
                <StatCard
                    title="Active Wholesalers"
                    value="452"
                    icon={Users}
                    trend="+5.4% Sync"
                    color="indigo"
                />
                <StatCard
                    title="Pending Shipments"
                    value="89"
                    icon={PackageCheck}
                    trend="-2% Delay"
                    color="emerald"
                />
            </div>

            {/* Main Visualizations */}
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card rounded-[2.5rem] p-8 space-y-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <TrendingUp className="w-32 h-32" />
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                        <div>
                            <h2 className="text-2xl font-black tracking-tighter">Wholesale Revenue</h2>
                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2 mt-1">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                +15.5% relative performance
                            </p>
                        </div>
                        <div className="flex bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-inner">
                            <ChartTrigger label="W" active={false} />
                            <ChartTrigger label="M" active={true} />
                            <ChartTrigger label="Y" active={false} />
                        </div>
                    </div>

                    <div className="h-[400px] w-full mt-4 relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-white/5" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 800 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 800 }}
                                    tickFormatter={(val) => `$${val}`}
                                />
                                <Tooltip
                                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    contentStyle={{
                                        borderRadius: '24px',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        background: 'rgba(15, 23, 42, 0.9)',
                                        backdropFilter: 'blur(10px)',
                                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                        fontSize: '11px',
                                        fontWeight: '900',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        color: '#fff'
                                    }}
                                    itemStyle={{ color: 'hsl(var(--primary))' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={5}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                    activeDot={{ r: 8, strokeWidth: 0, fill: 'hsl(var(--primary))' }}
                                    animationDuration={2000}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card rounded-[2.5rem] p-8 space-y-8 flex flex-col">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black tracking-tighter">Nexus Feed</h2>
                        <History className="w-5 h-5 text-muted-foreground/40" />
                    </div>

                    <div className="flex-1 space-y-8 overflow-y-auto pr-2 custom-scrollbar">
                        <ActivityItem
                            title="SKU Entry: JP-GLO-001"
                            desc="Premium Solar Array / Quantum Grade"
                            time="2m"
                            type="add"
                        />
                        <ActivityItem
                            title="Stock Warning level"
                            desc="Inventory < 5% / Cold-Chain Batch #04"
                            time="15m"
                            type="alert"
                        />
                        <ActivityItem
                            title="New Partner Verified"
                            desc="Global Integrated Retailers INC"
                            time="1h"
                            type="user"
                        />
                        <ActivityItem
                            title="Manifest Dispatched"
                            desc="Node Cluster-7 / Order #88,431"
                            time="2h"
                            type="success"
                        />
                    </div>

                    <button className="w-full py-4 glass text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-white dark:hover:bg-white/5 transition-all mt-4">
                        Audit All Transactions
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon: Icon, trend, color }: any) {
    const themes: any = {
        blue: "bg-blue-500/10 text-blue-500 shadow-blue-500/20",
        indigo: "bg-indigo-500/10 text-indigo-500 shadow-indigo-500/20",
        emerald: "bg-emerald-500/10 text-emerald-500 shadow-emerald-500/20",
    };

    return (
        <div className="glass-card rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 transition-all group">
            <div className="flex items-start justify-between mb-8">
                <div className={`p-4 rounded-3xl ${themes[color] || themes.blue} shadow-inner transition-transform group-hover:scale-110 ease-out duration-500`}>
                    <Icon className="w-7 h-7" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-tighter text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                    <ArrowUpRight className="w-3 h-3" /> {trend}
                </div>
            </div>
            <div className="space-y-2">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{title}</p>
                <div className="text-5xl font-black tracking-tighter text-gradient">{value}</div>
            </div>
        </div>
    );
}

function ActivityItem({ title, desc, time, type }: any) {
    const iconColors: any = {
        add: "bg-blue-500 shadow-blue-500/40",
        alert: "bg-orange-500 shadow-orange-500/40",
        user: "bg-indigo-500 shadow-indigo-500/40",
        success: "bg-emerald-500 shadow-emerald-500/40"
    };

    return (
        <div className="flex gap-5 group items-start">
            <div className="relative mt-1.5 shrink-0">
                <div className={`w-3 h-3 rounded-full ${iconColors[type] || 'bg-slate-500'} z-10 relative shadow-lg`} />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[2px] h-[calc(100%+1.5rem)] bg-slate-100 dark:bg-white/5 group-last:hidden" />
            </div>
            <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[13px] font-black tracking-tight truncate leading-none uppercase">{title}</h4>
                    <span className="text-[9px] font-black text-muted-foreground/40 shrink-0">{time}</span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground/80 line-clamp-1 leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

function ChartTrigger({ label, active }: { label: string, active: boolean }) {
    return (
        <button className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-muted-foreground/60 hover:text-foreground'}`}>
            {label}
        </button>
    );
}

