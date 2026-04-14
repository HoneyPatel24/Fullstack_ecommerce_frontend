import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/apiClient';

interface Product {
    id: number | string;
    name: string;
    description?: string;
    price: number;
    stock: number;
    imageUrl?: string;
    category?: { id: number; name: string };
    creator?: { name: string; role: string };
}

interface Category {
    id: number;
    name: string;
}

const Products: React.FC = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters state
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
    const [roleFilter, setRoleFilter] = useState<'ALL' | 'SUPER_ADMIN' | 'SUB_ADMIN'>('ALL');
    const [sortBy, setSortBy] = useState('newest');

    const fetchData = async () => {
        try {
            setLoading(true);
            const [prodRes, catRes] = await Promise.all([
                api.getProducts(),
                api.getCategories()
            ]);
            
            setProducts((prodRes.data as any)?.products || []);
            setCategories((catRes.data as any)?.data || []);
            setError(null);
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError('Failed to load collection. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const toggleCategory = (id: number) => {
        setSelectedCategories(prev => 
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const resetFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 2000]);
        setRoleFilter('ALL');
    };

    const filteredProducts = products.filter(p => {
        const matchesCategory = selectedCategories.length === 0 || (p.category && selectedCategories.includes(p.category.id));
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
        const matchesRole = roleFilter === 'ALL' || p.creator?.role === roleFilter;
        return matchesCategory && matchesPrice && matchesRole;
    }).sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return 0; // Default newest (assuming order from API is chronological)
    });

    return (
        <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900">
            {/* Header / Nav shorthand */}
            <nav className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-12">
                    <h1 onClick={() => navigate('/dashboard')} className="text-xl font-black text-indigo-700 tracking-tighter cursor-pointer italic transition-transform active:scale-95">MERCHANT</h1>
                    <div className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-gray-400">
                        <span className="text-indigo-600 border-b-2 border-indigo-600 pb-1 cursor-default">Shop</span>
                        <span className="hover:text-indigo-600 transition-colors cursor-pointer">Collections</span>
                        <span className="hover:text-indigo-600 transition-colors cursor-pointer">Lookbook</span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-all relative">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full"></span>
                    </button>
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden cursor-pointer" onClick={() => navigate('/dashboard')}>
                        <img src="https://i.pravatar.cc/100?u=merchant" className="w-full h-full object-cover" alt="User" />
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 py-12">
                <div className="mb-12 space-y-2">
                    <h2 className="text-5xl font-black tracking-tight leading-none italic uppercase">Shop the Collection</h2>
                    <p className="text-gray-500 font-medium italic max-w-2xl leading-relaxed">
                        An intentionally curated selection of premium essentials designed for the discerning professional.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
                    {/* Sidebar Filters */}
                    <aside className="space-y-10 lg:sticky lg:top-32">
                        {/* Categories */}
                        <div className="space-y-6">
                            <h4 className="text-[11px] font-black text-gray-400 tracking-widest uppercase">Category</h4>
                            <div className="space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input 
                                        type="checkbox" 
                                        checked={selectedCategories.length === 0} 
                                        onChange={() => setSelectedCategories([])}
                                        className="w-5 h-5 rounded-lg border-gray-200 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer"
                                    />
                                    <span className={`text-sm font-bold tracking-tight ${selectedCategories.length === 0 ? 'text-indigo-600' : 'text-gray-500 group-hover:text-gray-900'}`}>All Pieces</span>
                                </label>
                                {categories.map(cat => (
                                    <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                                        <input 
                                            type="checkbox" 
                                            checked={selectedCategories.includes(cat.id)}
                                            onChange={() => toggleCategory(cat.id)}
                                            className="w-5 h-5 rounded-lg border-gray-200 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer"
                                        />
                                        <span className={`text-sm font-bold tracking-tight ${selectedCategories.includes(cat.id) ? 'text-indigo-600' : 'text-gray-500 group-hover:text-gray-900'}`}>{cat.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[11px] font-black text-gray-400 tracking-widest uppercase">Price Range</h4>
                                <span className="text-[10px] font-black text-indigo-600">${priceRange[1]}+</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="2000" 
                                step="50"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                            />
                            <div className="flex justify-between text-[10px] font-black text-gray-300">
                                <span>$0</span>
                                <span>$2,000+</span>
                            </div>
                        </div>

                        {/* Added By */}
                        <div className="space-y-6">
                            <h4 className="text-[11px] font-black text-gray-400 tracking-widest uppercase">Added By</h4>
                            <div className="flex flex-col gap-2">
                                {[
                                    { id: 'ALL', label: 'All Curator Roles' },
                                    { id: 'SUPER_ADMIN', label: 'Super Admin Only' },
                                    { id: 'SUB_ADMIN', label: 'Sub Admin Only' }
                                ].map(role => (
                                    <button 
                                        key={role.id}
                                        onClick={() => setRoleFilter(role.id as any)}
                                        className={`text-left px-5 py-3 rounded-2xl text-xs font-black tracking-tight transition-all border ${roleFilter === role.id ? 'bg-indigo-50 border-indigo-100 text-indigo-600 shadow-sm' : 'bg-transparent border-transparent text-gray-400 hover:text-gray-900'}`}
                                    >
                                        {role.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Reset */}
                        <button 
                            onClick={resetFilters}
                            className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors border-b border-transparent hover:border-indigo-600 pb-0.5"
                        >
                            Reset Selection
                        </button>
                    </aside>

                    {/* Product Grid Area */}
                    <div className="lg:col-span-3 space-y-10">
                        {/* Toolbar */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                            <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                                Showing <span className="text-indigo-600">{filteredProducts.length}</span> high-end pieces
                            </p>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Sort by:</span>
                                <select 
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="text-xs font-black tracking-tight bg-transparent border-none outline-none cursor-pointer focus:ring-0 text-gray-900"
                                >
                                    <option value="newest">Newest Arrivals</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Grid */}
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="space-y-4 animate-pulse">
                                        <div className="aspect-4/5 bg-gray-200 rounded-4xl"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                                        <div className="h-6 bg-gray-200 rounded w-2/3"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                    </div>
                                ))}
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
                                <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-400">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-black italic">Collection Unavailable</h3>
                                    <p className="text-gray-500 text-sm mt-1">{error}</p>
                                </div>
                                <button onClick={fetchData} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">Retry Fetch</button>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-black italic">No Matches Found</h3>
                                    <p className="text-gray-500 text-sm mt-1 italic">Try adjusting your filters to find more essentials.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                                {filteredProducts.map((p) => (
                                    <div 
                                        key={p.id} 
                                        className="group cursor-pointer"
                                        onClick={() => navigate(`/product/${p.id}`)}
                                    >
                                        <div className="aspect-4/5 rounded-4xl bg-white mb-6 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative">
                                            <img 
                                                src={p.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2070'} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                                alt={p.name} 
                                            />
                                            <div className="absolute top-6 left-6 flex flex-col gap-2">
                                                <span className="bg-white/90 backdrop-blur-md text-gray-950 text-[9px] font-black px-3 py-1.5 rounded-full shadow-sm tracking-widest uppercase">NEW</span>
                                            </div>
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    // Add to cart logic here
                                                }}
                                                className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                                            </button>
                                        </div>
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors uppercase italic tracking-tighter leading-none">{p.name}</h4>
                                                <p className="text-[10px] font-black text-gray-400 mt-2 tracking-widest uppercase">{p.category?.name || 'ESSENTIALS'}</p>
                                            </div>
                                            <p className="text-lg font-black text-gray-900 tracking-tight">${p.price.toLocaleString()}</p>
                                        </div>
                                        <p className="text-xs text-gray-500 font-medium italic line-clamp-2 leading-relaxed mb-4">
                                            {p.description || 'Intentionally designed minimal essential for your curated professional collection.'}
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest border ${p.creator?.role === 'SUPER_ADMIN' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                                                {p.creator?.role === 'SUPER_ADMIN' ? 'SUPER ADMIN' : 'SUB ADMIN'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination Shorthand */}
                        {!loading && !error && filteredProducts.length > 0 && (
                            <div className="flex justify-center items-center gap-4 py-8">
                                <button className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-indigo-600 transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="15 18 9 12 15 6"/></svg>
                                </button>
                                <button className="w-10 h-10 rounded-full bg-indigo-600 text-white text-xs font-black shadow-lg shadow-indigo-600/20">1</button>
                                <button className="w-10 h-10 rounded-full bg-white text-gray-500 text-xs font-black hover:bg-gray-100 transition-all">2</button>
                                <button className="w-10 h-10 rounded-full bg-white text-gray-500 text-xs font-black hover:bg-gray-100 transition-all">3</button>
                                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-indigo-600 transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Simple Footer */}
            <footer className="border-t border-gray-100 py-12 text-center">
                <p className="text-[10px] font-black text-gray-300 tracking-widest uppercase mb-4">© 2024 THE ELEVATED MERCHANT. ESTABLISHED IN EXCELLENCE.</p>
            </footer>
        </div>
    );
};

export default Products;
