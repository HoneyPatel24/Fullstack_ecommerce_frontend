import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import {getECommerceAPI} from '../api/generated';
import { PostAuthRegisterBodyRole } from '../api/generated';
const api = getECommerceAPI(axios);

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState<PostAuthRegisterBodyRole>(PostAuthRegisterBodyRole.USER);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const response = await api.postAuthRegister({
                name,
                email,
                password,
                // @ts-ignore - The generated types might be slightly off
                role: selectedRole
            });
            if (response.status === 200 || response.status === 201) {
                navigate('/login');
            }
        } catch (err: any) {
            console.error('Registration error:', err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#f5f3ff] to-[#ede9fe] p-5 font-sans">
            <div className="bg-white p-10 rounded-4xl shadow-2xl w-full max-w-[440px] text-center border border-white/20">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Create Your Account</h1>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-[320px] mx-auto">
                        Join the Indigo Nexus ecosystem and begin your journey through the curated merchant experience.
                    </p>
                    {error && (
                        <div className="mt-4 p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-lg border border-red-100 italic">
                            {error}
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="text-left space-y-5">
                    {/* Role Selection Tabs */}
                    <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">Register as</label>
                        <div className="bg-gray-50/50 p-1.5 rounded-2xl border border-gray-100 flex gap-2">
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
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">FULL NAME</label>
                        <input 
                            type="text" 
                            placeholder="Enter your name" 
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-300"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">EMAIL ADDRESS</label>
                        <input 
                            type="email" 
                            placeholder="name@company.com" 
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-300"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[11px] font-bold text-gray-500 tracking-wider uppercase">PASSWORD</label>
                        <div className="relative group">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="********" 
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button 
                                type="button" 
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" 
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    {showPassword ? (
                                        <>
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                            <line x1="1" y1="1" x2="23" y2="23"></line>
                                        </>
                                    ) : (
                                        <>
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </>
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold text-[15px] transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-700 hover:shadow-lg active:scale-[0.98]'}`}
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Creating Account...
                            </>
                        ) : 'Create Account'}
                    </button>
                </form>

                <div className="my-8 relative flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-100"></div>
                    </div>
                </div>

                <div className="mt-10 text-sm text-gray-500">
                    Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline ml-1 transition-all">Log in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
