import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getECommerceAPI, PostAuthRegisterBodyRole } from '../api/generated';
const api = getECommerceAPI(axios);

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    // const [selectedRole, setSelectedRole] = useState<PostAuthRegisterBodyRole>(PostAuthRegisterBodyRole.USER);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const response = await api.postAuthLogin({
                email,
                password,
                // @ts-ignore - The generated types might be slightly off
                // role: selectedRole 
            });
            console.log('Login response:', response);
            if (response.status === 200 || response.status === 201) {
                const token = (response.data as any)?.accessToken;
                const refreshtoken = (response.data as any)?.refreshToken;
                if (token) {
                    localStorage.setItem('token', token);
                    localStorage.setItem('refreshtoken', refreshtoken);
                    localStorage.setItem('user', JSON.stringify((response.data as any)?.user));
                    navigate('/dashboard');
                }
            }
        } catch (err: any) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#f5f3ff] to-[#ede9fe] p-5 font-sans">
            {/* Header Logo & Title */}
            <div className="mb-8 text-center">
                <div className="mx-auto mb-3 bg-[#4338ca] w-12 h-12 flex items-center justify-center rounded-xl shadow-md">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                        <line x1="12" y1="22.08" x2="12" y2="12"></line>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Indigo Nexus</h2>
            </div>

            {/* Login Card */}
            <div className="bg-white p-10 rounded-4xl shadow-2xl w-full max-w-[440px] border border-white/20">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                    <p className="text-gray-500 text-sm">
                        Please enter your details to sign in to your account.
                    </p>
                    {error && (
                        <div className="mt-4 p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-lg border border-red-100 italic">
                            {error}
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Role Selection Tabs */}
                    <div className="space-y-2">
                        {/* <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">Sign in as</label> */}
                        {/* <div className="bg-gray-50/50 p-1.5 rounded-2xl border border-gray-100 flex gap-2">
                            {[
                                { id: 'USER', label: 'User' },
                                { id: 'SUB_ADMIN', label: 'Sub Admin' },
                                { id: 'SUPER_ADMIN', label: 'Super Admin' }
                            ].map((role) => (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => setSelectedRole(role.id as PostAuthRegisterBodyRole)}
                                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                                        selectedRole === role.id 
                                            ? 'bg-white text-indigo-700 shadow-sm border border-indigo-100' 
                                            : 'text-gray-400 hover:text-gray-600'
                                    }`}
                                >
                                    {role.label}
                                </button>
                            ))}
                        </div> */}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">EMAIL ADDRESS</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                    <polyline points="22,6 12,13 2,6"></polyline>
                                </svg>
                            </span>
                            <input 
                                type="email" 
                                placeholder="name@company.com" 
                                className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-sm transition-all focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-300 bg-gray-50/50"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-[11px] font-bold text-gray-500 tracking-wider uppercase">PASSWORD</label>
                            <Link to="/forgot-password"  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700">Forgot Password?</Link>
                        </div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                            </span>
                            <input 
                                type="password" 
                                placeholder="********" 
                                className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-xl text-sm transition-all focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-300 bg-gray-50/50"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center gap-2">
                        <input 
                            type="checkbox" 
                            id="remember-me"
                            className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <label htmlFor="remember-me" className="text-sm text-gray-500 cursor-pointer select-none">Remember me for 30 days</label>
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full py-3 bg-[#6366f1] text-white rounded-xl font-semibold text-[15px] transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-600 hover:shadow-lg active:scale-[0.98]'}`}
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Logging in...
                            </>
                        ) : 'Login to Dashboard'}
                    </button>
                </form>

                <div className="mt-10 text-sm text-gray-500 text-center">
                    New to Indigo Nexus? <Link to="/register" className="text-indigo-600 font-bold hover:underline ml-1">Create an account</Link>
                </div>
            </div>

            {/* Bottom Footer Info */}
            <div className="mt-8 flex gap-6 text-[10px] font-bold text-gray-400 tracking-widest uppercase items-center">
                <div className="flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    SECURE SSL
                </div>
                <div className="flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    ENCRYPTED DATA
                </div>
            </div>
        </div>
    );
};

export default Login;
