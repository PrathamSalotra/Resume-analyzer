import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const Login = () => {
    const { loading, handlelogin } = useAuth();
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const navigate = useNavigate();

    async function stopformreload(evt) {
        evt.preventDefault();
        await handlelogin({ email, password });
        navigate('/');
    }

    if (loading) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-surface-main">
                <h2 className="text-on-surface font-headline-sm">Loading...</h2>
            </main>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-surface-main">
            {/* Login Container */}
            <div className="relative z-10 w-full max-w-md p-container-padding">
                {/* Brand Logo Area */}
                <div className="flex justify-center mb-10">
                    <h1 className="font-headline-md text-headline-md text-primary">Interview AI</h1>
                </div>
                {/* Login Card */}
                <div className="bg-surface-card rounded-lg p-8 border border-border-subtle shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface mb-6 text-center">Welcome Back</h2>
                    <form onSubmit={stopformreload} className="space-y-stack-gap">
                        {/* Email Field */}
                        <div>
                            <label className="block font-label-caps text-label-caps text-text-muted mb-2 uppercase" htmlFor="email">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">mail</span>
                                <input
                                    className="input-field block w-full pl-10 pr-3 py-3 rounded text-body-md font-body-md focus:ring-0"
                                    id="email"
                                    name="email"
                                    placeholder="you@company.com"
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setemail(e.target.value)}
                                />
                            </div>
                        </div>
                        {/* Password Field */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="block font-label-caps text-label-caps text-text-muted uppercase" htmlFor="password">
                                    Password
                                </label>
                                <a className="font-label-caps text-label-caps text-primary hover:text-primary-fixed-dim transition-colors" href="#">
                                    Forgot Password?
                                </a>
                            </div>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">lock</span>
                                <input
                                    className="input-field block w-full pl-10 pr-3 py-3 rounded text-body-md font-body-md focus:ring-0"
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    required
                                    type="password"
                                    value={password}
                                    onChange={(e) => setpassword(e.target.value)}
                                />
                            </div>
                        </div>
                        {/* Submit Button */}
                        <div className="pt-4">
                            <button className="btn-primary w-full py-3 rounded font-body-lg text-body-lg font-bold flex justify-center items-center gap-2" type="submit">
                                <span>Login</span>
                                <span className="material-symbols-outlined text-sm">login</span>
                            </button>
                        </div>
                    </form>
                    {/* Register Link */}
                    <div className="mt-8 text-center">
                        <p className="font-body-md text-body-md text-text-muted">
                            Don't have an account?{' '}
                            <Link className="text-primary hover:text-primary-fixed-dim font-semibold transition-colors" to="/register">
                                Register
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;