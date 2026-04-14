import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

const SuperAdminDashboard: React.FC = () => {
    return (
        <div className="flex min-h-screen bg-gray-50/50 font-sans text-gray-900">
            <AdminSidebar />

            <main className="flex-1 overflow-y-auto">
                <AdminHeader />

                <div className="p-12 space-y-12 max-w-7xl mx-auto">
                    {/* Page Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-black italic tracking-tighter">Executive Dashboard</h2>
                            <p className="text-gray-500 font-medium italic mt-1">Here's what's happening with your store today.</p>
                        </div>
                        <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            Create Report
                        </button>
                    </div>

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { label: 'TOTAL SALES', value: '$42,930.50', trend: '+12.5%', icon: 'dollar', color: 'indigo' },
                            { label: 'TOTAL ORDERS', value: '1,284', trend: '+8.2%', icon: 'shopping-bag', color: 'indigo' },
                            { label: 'NET REVENUE', value: '$18,402.00', trend: '-2.4%', icon: 'credit-card', color: 'emerald', inverse: true },
                            { label: 'USER GROWTH', value: '842', trend: '+24.0%', icon: 'users', color: 'indigo' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all text-gray-400">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            {stat.icon === 'dollar' && <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>}
                                            {stat.icon === 'shopping-bag' && <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>}
                                            {stat.icon === 'credit-card' && <><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></>}
                                            {stat.icon === 'users' && <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></>}
                                        </svg>
                                    </div>
                                    <span className={`text-[10px] font-black tracking-widest flex items-center gap-1 ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-400'}`}>
                                        {stat.trend.startsWith('+') ? (
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                                        ) : (
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
                                        )}
                                        {stat.trend}
                                    </span>
                                </div>
                                <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-1">{stat.label}</p>
                                <h3 className="text-2xl font-black tracking-tight mb-4">{stat.value}</h3>
                                <div className="h-6 w-full opacity-30">
                                    <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 20">
                                        <path d="M0 15 Q25 5 50 15 T100 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={stat.trend.startsWith('+') ? 'text-indigo-600' : 'text-red-400'}/>
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Middle Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Chart Area */}
                        <div className="lg:col-span-2 bg-white p-10 rounded-4xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-10">
                                <div>
                                    <h4 className="font-bold text-lg">Revenue Performance</h4>
                                    <p className="text-gray-400 text-xs mt-1">Projected vs. Actual earnings for Q4 2023</p>
                                </div>
                                <select className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs font-bold focus:ring-2 focus:ring-indigo-500 outline-none">
                                    <option>Last 30 Days</option>
                                    <option>Last 3 Months</option>
                                </select>
                            </div>
                            <div className="h-64 mt-12 flex items-end justify-between gap-4">
                                {[35, 60, 45, 80, 55, 70, 65, 85, 40, 95].map((h, i) => (
                                    <div key={i} className="flex-1 bg-indigo-50/50 rounded-lg relative group transition-all">
                                        <div 
                                            style={{ height: `${h}%` }} 
                                            className="absolute bottom-0 left-0 w-full bg-indigo-100 rounded-lg group-hover:bg-indigo-600 transition-all duration-300"
                                        ></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Side List */}
                        <div className="bg-white p-10 rounded-4xl shadow-sm border border-gray-100 flex flex-col h-full">
                            <h4 className="font-bold text-lg mb-8">Active Admins</h4>
                            <div className="space-y-6 flex-1">
                                {[
                                    { name: 'Sarah Jenkins', role: 'SUB ADMIN', avatar: 'https://i.pravatar.cc/150?u=sarah' },
                                    { name: 'David Wright', role: 'SUB ADMIN', avatar: 'https://i.pravatar.cc/150?u=david' },
                                    { name: 'Elena Rodriguez', role: 'SUB ADMIN', avatar: 'https://i.pravatar.cc/150?u=elena' },
                                ].map((adm, i) => (
                                    <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-2xl transition-all">
                                        <div className="flex items-center gap-4">
                                            <img src={adm.avatar} className="w-11 h-11 rounded-full border-2 border-transparent group-hover:border-indigo-600 transition-all" alt={adm.name} />
                                            <div>
                                                <p className="text-sm font-bold">{adm.name}</p>
                                                <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">{adm.role}</span>
                                            </div>
                                        </div>
                                        <svg className="text-gray-300 group-hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-8 py-3.5 border-2 border-indigo-100 rounded-2xl text-sm font-bold text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-95 shadow-lg shadow-indigo-600/5">
                                Manage Roles
                            </button>
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="bg-white p-10 rounded-4xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h4 className="font-bold text-lg">Recent Orders</h4>
                                <p className="text-gray-400 text-xs mt-1">Real-time order processing monitor</p>
                            </div>
                            <button className="text-indigo-600 text-sm font-bold hover:underline italic">View All Orders</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="text-[11px] font-black text-gray-400 tracking-widest uppercase border-b border-gray-100">
                                    <tr>
                                        <th className="text-left py-6">ORDER ID</th>
                                        <th className="text-left py-6">CUSTOMER</th>
                                        <th className="text-left py-6">STATUS</th>
                                        <th className="text-left py-6">AMOUNT</th>
                                        <th className="text-left py-6">ATTRIBUTION</th>
                                        <th className="text-right py-6"></th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm font-medium">
                                    {[
                                        { id: '#ORD-90231', cust: 'Jonathan Doe', avatar: 'https://i.pravatar.cc/150?u=johndoe', status: 'DELIVERED', amt: '$450.00', attr: 'Created by Super Admin' },
                                        { id: '#ORD-90232', cust: 'Melissa Smith', avatar: 'https://i.pravatar.cc/150?u=melissa', status: 'PROCESSING', amt: '$1,205.20', attr: 'Created by Sarah J.' },
                                        { id: '#ORD-90233', cust: 'Aaron King', avatar: 'https://i.pravatar.cc/150?u=aaron', status: 'PENDING', amt: '$89.99', attr: 'Created by David W.' },
                                    ].map((ord, i) => (
                                        <tr key={i} className="border-b border-gray-50/50 hover:bg-gray-50 transition-all group">
                                            <td className="py-6 font-bold text-indigo-600">{ord.id}</td>
                                            <td className="py-6">
                                                <div className="flex items-center gap-3">
                                                    <img src={ord.avatar} className="w-9 h-9 rounded-full shadow-sm" alt={ord.cust} />
                                                    <p className="font-bold">{ord.cust}</p>
                                                </div>
                                            </td>
                                            <td className="py-6 text-[10px] font-black tracking-widest leading-none">
                                                <span className={`px-4 py-1.5 rounded-full inline-block ${
                                                    ord.status === 'DELIVERED' ? 'bg-emerald-50 text-emerald-600' :
                                                    ord.status === 'PROCESSING' ? 'bg-indigo-50 text-indigo-600' :
                                                    'bg-red-50 text-red-600'
                                                }`}>
                                                    {ord.status}
                                                </span>
                                            </td>
                                            <td className="py-6 font-black">{ord.amt}</td>
                                            <td className="py-6 text-xs text-gray-400 italic">
                                                <div className="flex items-center gap-1.5">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                                    {ord.attr}
                                                </div>
                                            </td>
                                            <td className="py-6 text-right">
                                                <button className="p-2 hover:bg-indigo-50 rounded-xl transition-all text-gray-400 group-hover:text-indigo-600">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SuperAdminDashboard;
