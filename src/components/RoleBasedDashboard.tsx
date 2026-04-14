import React from 'react';
import UserDashboard from '../pages/dashboards/UserDashboard';
import SuperAdminDashboard from '../pages/dashboards/SuperAdminDashboard';
import SubAdminDashboard from '../pages/dashboards/SubAdminDashboard';

const RoleBasedDashboard: React.FC = () => {
    // In a real app, this would come from an AuthContext or API
    // const userRole = localStorage.getItem('user') || 'USER'; 
    const userData = localStorage.getItem('user');

const user = userData ? JSON.parse(userData) : null;
console.log('User role from localStorage ooooooo:', user?.role);
    switch (user?.role) {
        case 'SUPER_ADMIN':
            return <SuperAdminDashboard />;
        case 'SUB_ADMIN':
            return <SubAdminDashboard />;
        case 'USER':
        default:
            return <UserDashboard />;
    }
};

export default RoleBasedDashboard;
