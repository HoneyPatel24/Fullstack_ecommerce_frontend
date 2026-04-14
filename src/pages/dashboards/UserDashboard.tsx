import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroBg from '../../assets/hero_bg.png';
import trenchImg from '../../assets/trench.png';
import sneakersImg from '../../assets/sneakers.png';
import headphonesImg from '../../assets/headphones.png';
import candleImg from '../../assets/candle.png';
import { getECommerceAPI } from '../../api/generated';
import axios from 'axios';

const api = getECommerceAPI(axios);

const Dashboard: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await api.postAuthLogout({
                refreshToken: localStorage.getItem('refreshtoken') || ''
            });
            console.log('Logout response:', response);
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            localStorage.removeItem('refreshtoken');
            navigate('/login');
        } catch (err) {
            console.error('Logout error:', err);
        }

    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-12">
                    <h1 className="text-xl font-bold text-indigo-700 tracking-tight">Merchant Storefront</h1>
                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-500">
                        <a href="#" className="text-indigo-600 border-b-2 border-indigo-600 pb-1">Shop</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Categories</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Deals</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative group hidden lg:block">
                        <input 
                            type="text" 
                            placeholder="Search curated essentials..." 
                            className="bg-gray-100/50 border-none rounded-full px-5 py-2 pl-12 text-sm w-80 focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                            </svg>
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 border-2 border-white rounded-full"></span>
                        </button>
                        <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                                <path d="M3 6h18"></path>
                                <path d="M16 10a4 4 0 0 1-8 0"></path>
                            </svg>
                            <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-white">3</span>
                        </button>
                        <button onClick={handleLogout} className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden border-2 border-transparent hover:border-indigo-600 transition-all">
                            <img src="https://i.pravatar.cc/100?u=merchant" alt="Profile" className="w-full h-full object-cover" />
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 w-full py-8 space-y-16">
                {/* Hero Section */}
                <section className="relative h-[520px] rounded-4xl overflow-hidden shadow-2xl group">
                    <img src={heroBg} alt="Hero" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-center px-16 space-y-6 max-w-2xl text-white">
                        <span className="bg-emerald-400/90 text-emerald-950 text-xs font-bold px-4 py-1.5 rounded-full w-fit tracking-widest uppercase">SUMMER COLLECTION 2024</span>
                        <h2 className="text-5xl font-extrabold leading-tight">Elevate Your Everyday Essentials</h2>
                        <p className="text-lg text-gray-100/90 max-w-lg leading-relaxed">
                            Experience a curated selection of premium goods designed for the modern merchant lifestyle.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <button 
                                onClick={() => navigate('/products')}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all active:scale-95"
                            >
                                Shop The Collection
                            </button>
                        </div>
                    </div>
                </section>

                {/* Categories Section */}
                <section>
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h3 className="text-xl font-bold">Browse by Category</h3>
                            <p className="text-gray-500 text-sm italic">Find exactly what you're looking for</p>
                        </div>
                        <a href="#" className="text-indigo-600 text-sm font-bold flex items-center gap-1 hover:underline">
                            <button  onClick={() => navigate('/products')}> View All Categories
                                  
                            </button>
                           
                            
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {[
                            { name: 'Apparel', icon: 'shirt' },
                            { name: 'Home', icon: 'lamp' },
                            { name: 'Accessories', icon: 'watch' },
                            { name: 'Tech', icon: 'smartphone' },
                            { name: 'Beauty', icon: 'shopping-bag' },
                            { name: 'More', icon: 'grid' }
                        ].map((cat) => (
                            <div key={cat.name} className="bg-indigo-50/50 hover:bg-white hover:shadow-xl hover:-translate-y-1 p-6 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group border border-transparent hover:border-indigo-100">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                    <span className="text-indigo-600 group-hover:text-white">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            {cat.icon === 'shirt' && <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84h3v9c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2v-9h3a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>}
                                            {cat.icon === 'lamp' && <><path d="M9 2h6"/><path d="M12 2v20"/><path d="M8 22h8"/><path d="M16 12a4 4 0 0 0-8 0"/></>}
                                            {cat.icon === 'watch' && <><circle cx="12" cy="12" r="7"/><path d="M12 9v3l2 2"/><path d="M16.5 16.5l3.5 3.5"/><path d="M7.5 7.5l-3.5-3.5"/></>}
                                            {cat.icon === 'smartphone' && <><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>}
                                            {cat.icon === 'shopping-bag' && <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>}
                                            {cat.icon === 'grid' && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
                                        </svg>
                                    </span>
                                </div>
                                <span className="font-bold text-sm tracking-tight">{cat.name}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Featured Products Section */}
                <section>
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-black italic tracking-tighter">Featured Products</h3>
                        <div className="flex bg-gray-100 p-1.5 rounded-2xl gap-2 font-bold text-xs uppercase tracking-widest text-gray-500">
                            <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg">Trending</button>
                            <button className="hover:bg-gray-200 px-6 py-2 rounded-xl transition-all">New Arrivals</button>
                            <button className="hover:bg-gray-200 px-6 py-2 rounded-xl transition-all">Best Sellers</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { id: 1, title: 'Classic Heritage Trench', price: '$249.00', author: 'ELENA STYLES', image: trenchImg, badge: 'FAVORITE' },
                            { id: 2, title: 'Urban Flow Sneakers', price: '$120.00', author: 'ADMIN', image: sneakersImg, badge: 'NEW' },
                            { id: 3, title: 'Studio Pro-9 Headphones', price: '$350.00', author: 'STORE PICK', image: headphonesImg, badge: 'LIMITED' },
                            { id: 4, title: 'Midnight Scented Candle', price: '$45.00', author: 'CURATOR SAM', image: candleImg, badge: null }
                        ].map((prod) => (
                            <div key={prod.id} className="group relative">
                                <div className="aspect-4/5 rounded-4xl bg-gray-200 mb-4 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                                    <img src={prod.image} alt={prod.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    {prod.badge && (
                                        <div className="absolute top-5 left-5 bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg tracking-widest uppercase">
                                            {prod.badge}
                                        </div>
                                    )}
                                    <button className="absolute bottom-5 right-5 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-600 hover:text-white">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                                    </button>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-gray-400 text-[10px] font-bold tracking-widest">BY {prod.author}</p>
                                    <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors uppercase italic tracking-tighter">{prod.title}</h4>
                                    <p className="text-lg font-black text-indigo-700">{prod.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Promo Section */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                    <div className="lg:col-span-1 bg-indigo-100/50 rounded-4xl p-10 relative overflow-hidden group">
                        <div className="relative z-10 space-y-4">
                            <h3 className="font-bold text-gray-900">Join the Merchant Insider</h3>
                            <p className="text-sm text-gray-500 max-w-[200px]">Get early access to drops, exclusive discounts, and professional curation tips.</p>
                            <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-sm">
                                <input type="email" placeholder="Enter email" className="bg-transparent border-none text-sm flex-1 px-2 focus:ring-0" />
                                <button className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold active:scale-95">Subscribe</button>
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                            <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        </div>
                    </div>
                    <div className="bg-indigo-600 rounded-4xl p-10 text-white flex flex-col justify-center space-y-4 shadow-xl shadow-indigo-600/20 hover:-translate-y-2 transition-transform cursor-default">
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 18H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.19M15 18h3a2 2 0 0 1 2-2V8a2 2 0 0 1-2-2h-3M10 18v-4a2 2 0 0 1 2-2h4M10 18h4a2 2 0 0 0 2-2v-4M9 10H5v2h4v-2zM15 10h4v2h-4v-2z"/></svg>
                        </div>
                        <h3 className="font-bold text-xl uppercase italic tracking-tighter">Fast Delivery</h3>
                        <p className="text-white/70 text-sm">Free shipping on orders over $150</p>
                    </div>
                    <div className="bg-emerald-900 rounded-4xl p-10 text-white flex flex-col justify-center space-y-4 shadow-xl shadow-emerald-900/20 hover:-translate-y-2 transition-transform cursor-default">
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        </div>
                        <h3 className="font-bold text-xl uppercase italic tracking-tighter">Authenticity</h3>
                        <p className="text-white/70 text-sm">100% verified premium goods</p>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-indigo-700 tracking-tight">Merchant Storefront</h2>
                        <p className="text-sm text-gray-500 leading-relaxed italic">
                            Redefining the digital marketplace with artisanal curation and premium service for the modern consumer.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-600 hover:text-white transition-all">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                            </a>
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-indigo-600 hover:text-white transition-all">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Explore</h4>
                        <ul className="space-y-3 text-sm text-gray-500 font-semibold">
                            <li><a href="#" className="hover:text-indigo-600">Men's Fashion</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Women's Fashion</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Smart Home</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Limited Drops</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
                        <ul className="space-y-3 text-sm text-gray-500 font-semibold">
                            <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Affiliates</a></li>
                            <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Contact</h4>
                        <ul className="space-y-4 text-sm text-gray-500 font-semibold">
                            <li className="flex items-center gap-3">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                hello@merchantstore.com
                            </li>
                            <li className="flex items-center gap-3">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                +1 (555) 000-1234
                            </li>
                            <li className="flex items-center gap-3">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                5th Ave, Manhattan, NY
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                    <p>© 2024 THE ELEVATED MERCHANT. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-600">Terms of Service</a>
                        <a href="#" className="hover:text-indigo-600">Cookie Settings</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Dashboard;
