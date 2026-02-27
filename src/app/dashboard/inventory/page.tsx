"use client";

import {
    Filter,
    Plus,
    Search,
    SlidersHorizontal,
    Loader2,
    Package,
    ArrowUpDown,
    MoreHorizontal,
    Download,
    Eye,
    ChevronLeft,
    ChevronRight,
    SearchX
} from "lucide-react";
import { useState, useEffect } from "react";
import { ProductSheet } from "@/components/product-sheet";

export default function InventoryPage() {
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchProducts = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/products');
            const data = await res.json();
            if (Array.isArray(data)) {
                setProducts(data);
            }
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const openCreate = () => {
        setSelectedProduct(null);
        setIsSheetOpen(true);
    };

    const openEdit = (product: any) => {
        setSelectedProduct(product);
        setIsSheetOpen(true);
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tighter text-gradient leading-none">Inventory Hub</h1>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
                        <Package className="w-3.5 h-3.5" /> Central Command Center
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-5 py-3 glass-card rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white dark:hover:bg-white/10 transition-all flex items-center gap-2">
                        <Download className="w-4 h-4" /> Bulk Export
                    </button>
                    <button
                        onClick={openCreate}
                        className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/25 hover:shadow-primary/40 active:scale-95 transition-all flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> New SKU Entry
                    </button>
                </div>
            </div>

            {/* Main Table Container */}
            <div className="glass-card rounded-[2.5rem] overflow-hidden border-0 shadow-2xl shadow-black/5">
                {/* Filters Row */}
                <div className="p-8 border-b border-slate-100 dark:border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-slate-50/50 dark:bg-black/20">
                    <div className="relative w-full lg:w-[400px] group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 transition-colors group-focus-within:text-primary" />
                        <input
                            type="text"
                            placeholder="Search Ledger: Name, Sku, Cat..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.25rem] py-3.5 pl-14 pr-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all placeholder:text-muted-foreground/30"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <FilterButton icon={Filter} label="Category" />
                        <FilterButton icon={SlidersHorizontal} label="Stock Flow" />
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[500px]">
                    {isLoading ? (
                        <div className="h-[500px] flex flex-col items-center justify-center text-muted-foreground">
                            <div className="w-20 h-20 bg-primary/5 rounded-[2.5rem] flex items-center justify-center mb-6 animate-pulse">
                                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 animate-pulse">Syncing Global Data-Nodes</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-muted-foreground/40 font-black uppercase text-[10px] tracking-[0.2em] border-b border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-black/10">
                                    <th className="px-10 py-6">Identity</th>
                                    <th className="px-10 py-6">Commodity Details</th>
                                    <th className="px-10 py-6">Logistics Mode</th>
                                    <th className="px-10 py-6 text-right">Unit Economics</th>
                                    <th className="px-10 py-6 text-right">Operational Stock</th>
                                    <th className="px-10 py-6 text-right">Terminal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                                {filteredProducts.length > 0 ? filteredProducts.map((p) => (
                                    <tr key={p._id || p.sku} className="hover:bg-primary/[0.02] dark:hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-10 py-7">
                                            <code className="text-[10px] font-black bg-slate-100 dark:bg-white/5 px-3 py-1.5 rounded-xl text-muted-foreground group-hover:text-primary transition-colors">
                                                {p.sku}
                                            </code>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 border border-transparent group-hover:border-primary/30 group-hover:scale-105 transition-all duration-500 shadow-inner">
                                                    <Package className="w-6 h-6" />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-sm font-black text-foreground tracking-tight group-hover:text-primary transition-colors">{p.name}</p>
                                                    <p className="text-[9px] text-muted-foreground/60 uppercase font-black tracking-widest">{p.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className={`px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest ${p.storageType === 'Cold-Chain' ? 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20' : 'bg-slate-100 dark:bg-white/10 text-slate-500'}`}>
                                                {p.storageType}
                                            </span>
                                        </td>
                                        <td className="px-10 py-7 text-right">
                                            <div className="space-y-1">
                                                <p className="text-sm font-black text-emerald-500 tracking-tight">${p.wholesalePrice}</p>
                                                <p className="text-[9px] text-muted-foreground/40 font-black uppercase tracking-tighter">Cost Ref: ${p.baseCost}</p>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7 text-right">
                                            <div className="flex flex-col items-end gap-2">
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`w-2 h-2 rounded-full ${p.stockLevel < 20 ? 'bg-destructive animate-ping' : 'bg-emerald-500'}`} />
                                                    <span className={`text-sm font-black tracking-tight ${p.stockLevel < 20 ? 'text-destructive' : 'text-foreground'}`}>
                                                        {p.stockLevel} <span className="text-[9px] uppercase font-black opacity-30 select-none">Units</span>
                                                    </span>
                                                </div>
                                                <div className="w-24 h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all duration-1000 ${p.stockLevel < 20 ? 'bg-destructive' : 'bg-emerald-500'}`}
                                                        style={{ width: `${Math.min((p.stockLevel / 200) * 100, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-500">
                                                <button
                                                    onClick={() => openEdit(p)}
                                                    className="p-3 glass-card rounded-2xl text-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-lg active:scale-95"
                                                    title="Modify Entry"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-3 hover:bg-slate-100 dark:hover:bg-white/5 rounded-2xl transition-all active:scale-90 text-muted-foreground">
                                                    <MoreHorizontal className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={6} className="px-10 py-32 text-center text-muted-foreground/40">
                                            <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
                                                <div className="w-24 h-24 bg-slate-50 dark:bg-white/5 rounded-[3rem] flex items-center justify-center shadow-inner">
                                                    <SearchX className="w-10 h-10 opacity-30" />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Entities Detected</p>
                                                    <p className="text-[11px] font-medium max-w-[200px] mx-auto opacity-60 italic leading-relaxed">Modify search parameters or initialize a new SKU in the nexus registry.</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination Registry */}
                <div className="px-10 py-8 border-t border-slate-100 dark:border-white/5 bg-slate-50/30 dark:bg-black/20 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-4">
                        <span className="flex items-center gap-2">Showing <span className="text-foreground">{filteredProducts.length}</span> / {products.length} Node Entries</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <PaginationNav icon={ChevronLeft} disabled={true} />
                        <div className="flex items-center p-1.5 bg-white dark:bg-black/20 rounded-2xl border border-slate-200 dark:border-white/10 shadow-inner">
                            <PageTrigger num={1} active={true} />
                            <PageTrigger num={2} active={false} />
                            <span className="px-3 text-[10px] opacity-20 font-black">...</span>
                            <PageTrigger num={14} active={false} />
                        </div>
                        <PaginationNav icon={ChevronRight} disabled={false} />
                    </div>
                </div>
            </div>

            <ProductSheet
                isOpen={isSheetOpen}
                onClose={() => {
                    setIsSheetOpen(false);
                    fetchProducts();
                }}
                product={selectedProduct}
            />
        </div>
    );
}

function FilterButton({ icon: Icon, label }: { icon: any, label: string }) {
    return (
        <button className="flex items-center gap-3 px-5 py-3 glass-card rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest hover:bg-white dark:hover:bg-white/10 transition-all border-0 shadow-sm active:scale-95 group">
            <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            {label}
        </button>
    );
}

function PaginationNav({ icon: Icon, disabled }: { icon: any, disabled: boolean }) {
    return (
        <button
            disabled={disabled}
            className="w-11 h-11 flex items-center justify-center glass-card rounded-2xl disabled:opacity-20 hover:bg-white dark:hover:bg-white/5 transition-all active:scale-90"
        >
            <Icon className="w-4 h-4" />
        </button>
    );
}

function PageTrigger({ num, active }: { num: number, active: boolean }) {
    return (
        <button className={cn(
            "w-9 h-9 flex items-center justify-center rounded-xl text-[10px] font-black tracking-tighter transition-all",
            active ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" : "text-muted-foreground hover:bg-slate-100 dark:hover:bg-white/5"
        )}>
            {num}
        </button>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}

