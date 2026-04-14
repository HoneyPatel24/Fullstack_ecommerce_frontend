import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api/apiClient';

interface Product {
    id: number | string;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    category?: { name: string };
    creator?: { name: string; role: string };
}

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState('S');

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                setLoading(true);
                const response = await api.getProductsId(id);
                setProduct((response.data as any)?.product || null);
            } catch (err: any) {
                console.error('Fetch product error:', err);
                setError('Product not found or failed to load.');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
                <h2 className="text-2xl font-black italic">Item Not Found</h2>
                <button onClick={() => navigate('/products')} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold">Back to Collections</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* Header */}
            <nav className="bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-12">
                    <h1 onClick={() => navigate('/dashboard')} className="text-xl font-black text-indigo-700 tracking-tighter cursor-pointer italic transition-transform active:scale-95">MERCHANT</h1>
                    <div className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-gray-400">
                        <Link to="/products" className="hover:text-indigo-600 transition-colors">Shop</Link>
                        <span className="hover:text-indigo-600 transition-colors cursor-pointer">Collections</span>
                        <span className="hover:text-indigo-600 transition-colors cursor-pointer">Deals</span>
                        <span className="hover:text-indigo-600 transition-colors cursor-pointer">Support</span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="relative hidden md:block">
                        <input type="text" placeholder="Search product..." className="bg-gray-100 border-none rounded-full px-6 py-2 text-sm w-64 focus:ring-2 focus:ring-indigo-500" />
                        <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-all relative">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full"></span>
                    </button>
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden cursor-pointer" onClick={() => navigate('/dashboard')}>
                        <img src="https://i.pravatar.cc/100?u=merchant" className="w-full h-full object-cover" alt="User" />
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 py-10">
                {/* Breadcrumbs */}
                <div className="mb-10 flex items-center gap-2 text-[10px] font-black tracking-widest text-gray-400 uppercase">
                    <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">Home</Link>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
                    <Link to="/products" className="hover:text-indigo-600 transition-colors">{product.category?.name || 'Collection'}</Link>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6"/></svg>
                    <span className="text-gray-900">{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Images */}
                    <div className="space-y-6">
                        <div className="aspect-4/5 rounded-4xl bg-gray-50 overflow-hidden shadow-2xl border border-gray-100">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="aspect-square rounded-3xl bg-gray-50 overflow-hidden shadow-md border border-gray-100">
                                <img src={product.imageUrl} alt="Sub view" className="w-full h-full object-cover grayscale brightness-90" />
                            </div>
                            <div className="aspect-square rounded-3xl bg-gray-50 overflow-hidden shadow-md border border-gray-100">
                                <img src="https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=2070" alt="Lifestyle" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase border border-indigo-100">Exclusive Curator Pick</span>
                                <div className="flex items-center gap-1.5 font-bold text-sm">
                                    <svg className="text-amber-400 fill-current" width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                                    <span>4.9</span>
                                    <span className="text-gray-400 text-xs font-medium">(128 reviews)</span>
                                </div>
                            </div>
                            <h2 className="text-4xl font-extrabold tracking-tight uppercase italic">{product.name}</h2>
                            <div className="flex items-end gap-4">
                                <span className="text-3xl font-black text-indigo-600">${product.price.toLocaleString()}</span>
                                <span className="text-lg text-gray-300 font-bold line-through mb-1">${(product.price * 1.4).toFixed(0)}</span>
                            </div>
                        </div>

                        {/* Curator Info */}
                        <div className="bg-gray-50 rounded-3xl p-5 flex items-center justify-between border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-white overflow-hidden border-2 border-white shadow-sm">
                                    <img src="https://i.pravatar.cc/100?u=curator" className="w-full h-full object-cover" alt="Curator" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Curated Selection</p>
                                    <p className="text-sm font-bold text-gray-900 tracking-tight">Added by {product.creator?.name || 'Senior Merchant'}</p>
                                </div>
                            </div>
                            <button className="text-xs font-black text-indigo-600 uppercase tracking-widest border-b border-indigo-600 hover:text-indigo-700 transition-colors">Follow</button>
                        </div>

                        <p className="text-gray-500 leading-relaxed font-medium italic">
                            {product.description || 'A timeless silhouette reimagined for the modern merchant. Crafted with meticulous attention to detail, this essential piece embodies the perfect balance of aesthetic appeal and professional utility.'}
                        </p>

                        {/* Size Selection */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
                                <span className="text-gray-400">Select Size</span>
                                <button className="text-indigo-600 border-b border-indigo-600 pb-0.5">Size Guide</button>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                {['XS', 'S', 'M', 'L'].map(size => (
                                    <button 
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-4 rounded-2xl text-xs font-black transition-all border ${selectedSize === size ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20' : 'bg-white text-gray-400 border-gray-100 hover:border-indigo-200'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Order Actions */}
                        <div className="space-y-4 pt-4">
                            <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                                Add to Cart
                            </button>
                            <button className="w-full bg-indigo-50 text-indigo-700 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-100 transition-all flex items-center justify-center gap-3 active:scale-95 border border-indigo-100">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                                Wishlist
                            </button>
                        </div>

                        {/* Feature Cards */}
                        <div className="grid grid-cols-2 gap-6 pb-10">
                            <div className="bg-indigo-50/30 p-5 rounded-3xl border border-indigo-50">
                                <div className="text-indigo-600 mb-3"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66-5.66 5.66-5.66-5.66z"/><path d="M12 12.12l5.66 5.66-5.66 5.66-5.66-5.66z"/></svg></div>
                                <p className="text-sm font-bold text-gray-900 tracking-tight">Handcrafted</p>
                                <p className="text-[10px] font-medium text-gray-400 mt-1 italic uppercase tracking-wider">Italian gabardine finish</p>
                            </div>
                            <div className="bg-emerald-50/30 p-5 rounded-3xl border border-emerald-50">
                                <div className="text-emerald-600 mb-3"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                                <p className="text-sm font-bold text-gray-900 tracking-tight">Sustainable</p>
                                <p className="text-[10px] font-medium text-gray-400 mt-1 italic uppercase tracking-wider">Organic cotton blend</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProductDetails;
