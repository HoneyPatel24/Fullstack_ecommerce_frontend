import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';
import { api } from '../../api/apiClient';


const AddProduct: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

    const [formData, setFormData] = useState({
        name: '',
        categoryId: '',
        description: '',
        price: '',
        stock: '',
        brand: '',
        tags: '',
        imageUrl: '',
    });

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.getCategories();
                // Backend returns { data: [...] }
                const data = (response.data as any)?.data || [];
                setCategories(data);
            } catch (err) {
                console.error('Failed to fetch categories:', err);
            }
        };
        fetchCategories();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.name || !formData.price || !formData.stock) {
            setError('Please fill in all required fields (Name, Price, Stock).');
            return;
        }

        try {
            setLoading(true);
            setError(null);
            
            const productData: any = {
                name: formData.name,
                description: formData.description,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock, 10),
                imageUrl: formData.imageUrl || null,
            };
            if (formData.categoryId) {
                productData.categoryId = parseInt(formData.categoryId, 10);
            }
            await api.postProducts(productData);
            navigate('/admin/products');
        } catch (err: any) {
            console.error('Create product error:', err);
            setError(err.response?.data?.message || 'Failed to create product. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50/50 font-sans text-gray-900">
            <AdminSidebar />

            <main className="flex-1 overflow-y-auto">
                <AdminHeader />

                <form onSubmit={handleSubmit} className="p-12 space-y-8 max-w-7xl mx-auto">
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase">
                                <span className="text-gray-400">CATALOG</span>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-300"><polyline points="9 18 15 12 9 6"/></svg>
                                <span className="text-indigo-600">NEW ITEM</span>
                            </div>
                            <h2 className="text-4xl font-black tracking-tight text-gray-900 leading-none py-2">Add New Product</h2>
                            <p className="text-gray-500 font-medium italic mt-1 max-w-xl">Configure your product details, pricing, and media to list it on the marketplace.</p>
                        </div>
                        <div className="flex items-center gap-4 pt-4">
                            <button 
                                type="button"
                                onClick={() => navigate('/admin/products')}
                                className="px-8 py-3.5 rounded-2xl font-bold text-sm bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all border border-transparent active:scale-95"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit"
                                disabled={loading}
                                className={`px-10 py-3.5 rounded-2xl font-bold text-sm text-white shadow-xl transition-all active:scale-95 flex items-center gap-3 ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20'}`}
                            >
                                {loading && <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>}
                                {loading ? 'Saving...' : 'Save Product'}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 animate-in fade-in slide-in-from-top-4 duration-300">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            <span className="text-sm font-bold tracking-tight">{error}</span>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-10">
                            <section className="bg-white p-10 rounded-4xl shadow-sm border border-gray-100 flex flex-col gap-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                                    </div>
                                    <h3 className="text-xl font-black tracking-tight">Basic Information</h3>
                                </div>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">PRODUCT NAME *</label>
                                        <input 
                                            type="text" 
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="e.g. Minimalist Ceramic Vase"
                                            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">CATEGORY</label>
                                            <select 
                                                name="categoryId"
                                                value={formData.categoryId}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none appearance-none cursor-pointer"
                                            >
                                                <option value="">Select a category</option>
                                                {categories.map(cat => (
                                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-gray-900">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">DESCRIPTION</label>
                                        <div className="border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                                            <div className="bg-gray-50/50 px-4 py-2 border-b border-gray-100 flex gap-4">
                                                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all font-serif font-black">B</button>
                                                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all italic font-serif">I</button>
                                                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all underline font-serif underline-offset-4">U</button>
                                                <div className="w-px h-4 bg-gray-200 self-center mx-1"></div>
                                                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-400 transition-all">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                                </button>
                                            </div>
                                            <textarea 
                                                name="description"
                                                value={formData.description}
                                                onChange={handleChange}
                                                rows={8}
                                                placeholder="Describe your product in detail..."
                                                className="w-full bg-white px-6 py-4 text-sm focus:bg-white transition-all outline-none resize-none"
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section className="bg-white p-10 rounded-4xl shadow-sm border border-gray-100 flex flex-col gap-8 text-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                                    </div>
                                    <h3 className="text-xl font-black tracking-tight italic">Pricing & Inventory</h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2 text-gray-900 italic">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">PRICE *</label>
                                        <div className="relative">
                                            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                                            <input 
                                                type="number" 
                                                step="0.01"
                                                name="price"
                                                value={formData.price}
                                                onChange={handleChange}
                                                required
                                                placeholder="0.00"
                                                className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-10 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1 italic">STOCK QUANTITY *</label>
                                        <input 
                                            type="number" 
                                            name="stock"
                                            value={formData.stock}
                                            onChange={handleChange}
                                            required
                                            placeholder="0"
                                            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                                        />
                                    </div>
                                </div>
                            </section>
                        </div>

                        <div className="space-y-10">
                            <section className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100 flex flex-col gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                    </div>
                                    <h3 className="text-lg font-black tracking-tight">Media</h3>
                                </div>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">IMAGE URL</label>
                                        <input 
                                            type="text" 
                                            name="imageUrl"
                                            value={formData.imageUrl}
                                            onChange={handleChange}
                                            placeholder="https://example.com/image.jpg"
                                            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                                        />
                                    </div>

                                    <div className="border-2 border-dashed border-gray-100 rounded-3xl p-10 flex flex-col items-center justify-center gap-4 bg-gray-50/30 hover:bg-gray-50 hover:border-indigo-200 transition-all cursor-pointer group">
                                        <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-bold text-gray-900 tracking-tight">Drag & Drop or Click</p>
                                            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">Upload up to 5 images</p>
                                        </div>
                                    </div>

                                    {formData.imageUrl && (
                                        <div className="aspect-4/5 bg-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
                                            <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                </div>
                            </section>

                            <section className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100 flex flex-col gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>
                                    </div>
                                    <h3 className="text-lg font-black tracking-tight text-gray-700">Organization</h3>
                                </div>

                                <div className="space-y-6 text-gray-900">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">BRAND</label>
                                        <input 
                                            type="text" 
                                            name="brand"
                                            value={formData.brand}
                                            onChange={handleChange}
                                            placeholder="e.g. Artisanal Co."
                                            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-gray-400 tracking-widest uppercase ml-1">TAGS</label>
                                        <textarea 
                                            name="tags"
                                            value={formData.tags}
                                            onChange={handleChange}
                                            rows={4}
                                            placeholder="handmade, ceramic, minimal..."
                                            className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none resize-none"
                                        ></textarea>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddProduct;
