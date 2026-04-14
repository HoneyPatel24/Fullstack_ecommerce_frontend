import React from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import AdminHeader from '../../components/AdminHeader';

const SubAdminDashboard: React.FC = () => {
    return (
        <div className="flex min-h-screen bg-gray-50/50 font-sans text-gray-900">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto">
                <AdminHeader />
                <div className="p-12">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Sub Admin Dashboard</h1>
                    <p className="text-gray-500 italic">Welcome to the Sub-Admin Portal.</p>
                </div>
            </main>
        </div>
    );
};

export default SubAdminDashboard;
