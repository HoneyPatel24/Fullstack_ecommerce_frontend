import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getECommerceAPI } from '../api/generated';
import axios from 'axios';

const api = getECommerceAPI(axios);

interface AdminHeaderProps {
    searchPlaceholder?: string;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ searchPlaceholder = "Search analytics or orders..." }) => {
    const navigate = useNavigate();
    
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    const user = userData ? JSON.parse(userData) : null;
    const role = user?.role || 'USER';

    const handleLogout = async () => {
        try {
            await api.postAuthLogout({
                refreshToken: localStorage.getItem('refreshtoken') || ''
            });
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            localStorage.removeItem('refreshtoken');
            navigate('/login');
        }
    };

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-12 py-6 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-6 w-full max-w-xl self-center">
                <div className="relative w-full group">
                    <input 
                        type="text" 
                        placeholder={searchPlaceholder}
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-3 pl-12 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all shadow-sm outline-none"
                    />
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2.5 hover:bg-gray-50 rounded-2xl transition-all group">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-indigo-600 transition-colors">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-400 border-2 border-white rounded-full"></span>
                </button>
                <div className="h-10 w-px bg-gray-100"></div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-sm font-bold">{user?.name || 'Admin User'}</p>
                        <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">{role.replace('_', ' ')}</p>
                    </div>
                    <div 
                        onClick={handleLogout}
                        className="w-11 h-11 rounded-2xl bg-gray-900 border-2 border-transparent hover:border-indigo-600 transition-all cursor-pointer group/avatar relative"
                    >
                        <img src={`https://i.pravatar.cc/150?u=${user?.id || 'admin'}`} className="w-full h-full object-cover rounded-2xl" alt="Admin" />
                        <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
