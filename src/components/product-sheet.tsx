"use client"

import { X, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ProductSheetProps {
    isOpen: boolean;
    onClose: () => void;
    product?: any;
}

export function ProductSheet({ isOpen, onClose, product }: ProductSheetProps) {
    const [mounted, setMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        sku: "",
        name: "",
        category: "Industrial",
        storageType: "Dry Storage",
        baseCost: 0,
        wholesalePrice: 0,
        stockLevel: 0,
    });

    useEffect(() => {
        if (product) {
            setFormData({
                sku: product.sku || "",
                name: product.name || "",
                category: product.category || "Industrial",
                storageType: product.storageType || "Dry Storage",
                baseCost: product.cost || 0,
                wholesalePrice: product.price || 0,
                stockLevel: product.stock || 0,
            });
        } else {
            setFormData({
                sku: "",
                name: "",
                category: "Industrial",
                storageType: "Dry Storage",
                baseCost: 0,
                wholesalePrice: 0,
                stockLevel: 0,
            });
        }
    }, [product, isOpen]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        setMounted(true);
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const url = product ? `/api/products/${product._id}` : '/api/products';
            const method = product ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                body: JSON.stringify(formData),
                headers: { 'Content-Type': 'application/json' },
            });

            if (res.ok) {
                onClose();
                router.refresh();
            } else {
                const data = await res.json();
                alert(data.error || "Something went wrong");
            }
        } catch (error) {
            console.error(error);
            alert("Failed to save product");
        } finally {
            setIsLoading(false);
        }
    };

    if (!mounted || !isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-opacity">
            <div
                className="w-full max-w-md h-full bg-card shadow-2xl border-l flex flex-col animate-in slide-in-from-right duration-300"
            >
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-bold">{product ? 'Edit Product' : 'Create New Product'}</h2>
                        <p className="text-sm text-muted-foreground mt-1">Fill in the details for wholesale inventory.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-accent rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">SKU Identification</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.sku}
                                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                    placeholder="JP-XXX-000"
                                    className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Stock Level</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.stockLevel}
                                    onChange={(e) => setFormData({ ...formData, stockLevel: parseInt(e.target.value) })}
                                    placeholder="0"
                                    className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Product Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Enter full product name..."
                                className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            >
                                <option>Electronics</option>
                                <option>Beverages</option>
                                <option>Industrial</option>
                                <option>Gourmet</option>
                                <option>Energy</option>
                            </select>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Storage Type</label>
                            <div className="flex gap-4 p-1 bg-muted rounded-lg">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, storageType: 'Dry Storage' })}
                                    className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${formData.storageType === 'Dry Storage' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:bg-background/50'}`}
                                >
                                    Dry Storage
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, storageType: 'Cold-Chain' })}
                                    className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${formData.storageType === 'Cold-Chain' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:bg-background/50'}`}
                                >
                                    Cold-Chain
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Base Cost ($)</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.baseCost}
                                    onChange={(e) => setFormData({ ...formData, baseCost: parseFloat(e.target.value) })}
                                    placeholder="0.00"
                                    className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold uppercase text-muted-foreground ml-1">Wholesale Price ($)</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.wholesalePrice}
                                    onChange={(e) => setFormData({ ...formData, wholesalePrice: parseFloat(e.target.value) })}
                                    placeholder="0.00"
                                    className="w-full bg-background border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="hidden" />
                </form>

                <div className="p-6 border-t bg-muted/30 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-2.5 border rounded-lg text-sm font-bold hover:bg-background transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={(e) => handleSubmit(e as any)}
                        disabled={isLoading}
                        className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                        {product ? 'Update Product' : 'Save Product'}
                    </button>
                </div>
            </div>
        </div>
    );
}
