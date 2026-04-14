import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getECommerceAPI } from '../api/generated';
import axios from 'axios';

const api = getECommerceAPI(axios);

interface SidebarItem {
    name: string;
    path: string;
    icon: string;
}

const AdminSidebar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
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

    const isAdmin = role === 'SUPER_ADMIN';
    
    const menuItems: SidebarItem[] = isAdmin ? [
        { name: 'Dashboard', path: '/dashboard', icon: 'grid' },
        { name: 'Products', path: '/admin/products', icon: 'package' },
        { name: 'Orders', path: '/admin/orders', icon: 'shopping-cart' },
        { name: 'Sub Admins', path: '/admin/sub-admins', icon: 'users' },
        { name: 'Analytics', path: '/admin/analytics', icon: 'bar-chart-2' },
        { name: 'Settings', path: '/admin/settings', icon: 'settings' },
    ] : [
        { name: 'Dashboard', path: '/dashboard', icon: 'grid' },
        { name: 'My Products', path: '/admin/products', icon: 'package' },
        { name: 'My Orders', path: '/admin/orders', icon: 'shopping-cart' },
    ];

    return (
        <aside className="w-72 bg-white border-r border-gray-100 flex flex-col p-8 space-y-12 h-screen sticky top-0">
            <div className="flex flex-col gap-1">
                <h1 className="text-xl font-bold text-indigo-700 tracking-tight">
                    {isAdmin ? 'Elevated Merchant' : 'Merchant Central'}
                </h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">
                    {isAdmin ? 'MANAGEMENT CONSOLE' : 'SUB-ADMIN PORTAL'}
                </p>
            </div>

            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <button 
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all ${isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-gray-400 hover:text-indigo-600 hover:bg-gray-50'}`}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                {item.icon === 'grid' && <g><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></g>}
                                {item.icon === 'package' && <g><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></g>}
                                {item.icon === 'shopping-cart' && <g><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></g>}
                                {item.icon === 'users' && <g><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></g>}
                                {item.icon === 'bar-chart-2' && <g><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></g>}
                                {item.icon === 'settings' && <g><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 1 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z"/><circle cx="12" cy="12" r="3"/></g>}
                            </svg>
                            {item.name}
                        </button>
                    );
                })}
            </nav>

          

            <button 
                onClick={handleLogout}
                className="flex items-center gap-4 px-6 py-3.5 rounded-2xl font-bold text-sm text-red-400 hover:bg-red-50 transition-all border border-transparent hover:border-red-100"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                Sign Out
            </button>
        </aside>
    );
};

export default AdminSidebar;
