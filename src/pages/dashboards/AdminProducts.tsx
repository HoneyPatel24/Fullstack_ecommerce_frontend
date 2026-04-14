import React, { useEffect, useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/apiClient';

interface Product {
    id: number | string;
    name: string;
    description?: string;
    price: number | string;
    stock: number | string;
    imageUrl?: string;
    category?: { name: string };
    creator?: { name: string; role: string };
}

const AdminProducts: React.FC = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await api.getProducts();
            // Backend returns { products: [...] }
            const data = (response.data as any)?.products || [];
            setProducts(data);
            setError(null);
        } catch (err: any) {
            console.error('Fetch products error:', err);
            setError('Failed to load products. Please check your connection or permissions.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="flex min-h-screen bg-gray-50/50 font-sans text-gray-900">
            <AdminSidebar />

            <main className="flex-1 overflow-y-auto">
                <AdminHeader searchPlaceholder="Search product name, SKU or brand..." />

                <div className="p-12 space-y-8 max-w-7xl mx-auto">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-3xl font-black tracking-tight">Catalog Inventory</h2>
                            <p className="text-gray-500 font-medium italic mt-1">Manage your complete product ecosystem with real-time stock tracking and authoritative oversight.</p>
                        </div>
                        <button 
                            onClick={() => navigate('/admin/products/add')}
                            className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all text-sm"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Add New Product
                        </button>
                    </div>

                    {/* Search and Filter */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1 relative">
                            <input 
                                type="text" 
                                placeholder="Search product name and category" 
                                className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3.5 pl-12 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                            />
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </div>
                        <select className="bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none shadow-sm appearance-none cursor-pointer">
                            <option>All Categories</option>
                        </select>
                        <button 
                            onClick={fetchProducts}
                            className="bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold hover:bg-gray-50 transition-all shadow-sm flex items-center justify-center gap-2 text-indigo-600"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                            Refresh List
                        </button>
                    </div>

                    {/* Table or States */}
                    <div className="bg-white rounded-4xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center h-[400px] gap-4">
                                <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
                                <p className="text-gray-400 font-bold tracking-widest text-xs uppercase animate-pulse">Synchronizing Inventory...</p>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center h-[400px] gap-6 px-8 text-center">
                                <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-400">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Sync Failed</h3>
                                    <p className="text-gray-500 text-sm mt-1 max-w-sm">{error}</p>
                                </div>
                                <button onClick={fetchProducts} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">Retry</button>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[400px] gap-6 text-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">No Products Found</h3>
                                    <p className="text-gray-500 text-sm mt-1 italic">Start building your catalog by adding your first product.</p>
                                </div>
                                <button className="text-indigo-600 font-bold hover:underline">Add First Product</button>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50/50 text-[11px] font-black text-gray-400 tracking-widest uppercase border-b border-gray-100">
                                        <tr>
                                            <th className="text-left py-6 px-8">PRODUCT</th>
                                            <th className="text-left py-6">CATEGORY</th>
                                            <th className="text-left py-6">PRICE</th>
                                            <th className="text-left py-6">STOCK</th>
                                            <th className="text-left py-6">ADDED BY</th>
                                            <th className="text-right py-6 px-8">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm font-medium">
                                        {products.map((prod, i) => (
                                            <tr key={prod.id || i} className="border-b border-gray-50/50 hover:bg-gray-50 transition-all group">
                                                <td className="py-6 px-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-14 h-14 bg-gray-100 rounded-2xl overflow-hidden border border-gray-100 group-hover:scale-110 transition-transform">
                                                            <img 
                                                                src={prod.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2070'} 
                                                                className="w-full h-full object-cover" 
                                                                alt={prod.name} 
                                                            />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors uppercase italic tracking-tighter">{prod.name}</p>
                                                            <p className="text-[10px] font-bold text-gray-400 mt-0.5">ID: {prod.id}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-6">
                                                    <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                                        {prod.category?.name || 'Uncategorized'}
                                                    </span>
                                                </td>
                                                <td className="py-6 font-black text-gray-900">
                                                    ${Number(prod.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                                </td>
                                                <td className="py-6">
                                                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black tracking-widest ${Number(prod.stock) < 10 ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-500'}`}>
                                                        {prod.stock} {Number(prod.stock) === 1 ? 'UNIT' : 'UNITS'} {Number(prod.stock) < 10 ? 'LEFT' : ''}
                                                    </span>
                                                </td>
                                                <td className="py-6">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest ${prod.creator?.role === 'SUPER_ADMIN' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'}`}>
                                                            <span className="w-1.5 h-1.5 rounded-full bg-current inline-block mr-2"></span>
                                                            {prod.creator?.name || 'ADMIN'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-6 px-8 text-right">
                                                    <button className="p-2.5 hover:bg-indigo-50 rounded-xl transition-all text-gray-300 hover:text-indigo-600">
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {!loading && !error && products.length > 0 && (
                            <div className="p-8 border-t border-gray-100 flex items-center justify-between">
                                <p className="text-xs text-gray-400 font-bold tracking-widest">SHOWING {products.length} OF {products.length} PRODUCTS</p>
                                <div className="flex gap-4">
                                    <button className="px-6 py-2.5 text-xs font-bold border border-gray-100 rounded-xl text-gray-400 hover:bg-gray-50 transition-all">PREVIOUS</button>
                                    <button className="px-6 py-2.5 text-xs font-bold bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">NEXT</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminProducts;
