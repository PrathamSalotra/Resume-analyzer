import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

const Register = () => {
    const { loading, handleregister } = useAuth();
    const navigate = useNavigate();
    const [username, setusername] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');

    async function stopformreload(evt) {
        evt.preventDefault();
        await handleregister({ username, email, password });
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
            {/* Registration Container */}
            <div className="relative z-10 w-full max-w-md p-container-padding">
                {/* Brand Logo Area */}
                <div className="flex justify-center mb-10">
                    <h1 className="font-headline-md text-headline-md text-primary">Interview AI</h1>
                </div>
                {/* Registration Card */}
                <div className="bg-surface-card rounded-lg p-8 border border-border-subtle shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
                    <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2 text-center">Create an Account</h2>
                    <p className="font-body-md text-body-md text-text-muted mb-6 text-center">Join the next generation of recruitment tools.</p>
                    <form onSubmit={stopformreload} className="space-y-stack-gap">
                        {/* Full Name Field (Username) */}
                        <div>
                            <label className="block font-label-caps text-label-caps text-text-muted mb-2 uppercase" htmlFor="fullName">
                                Full Name
                            </label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">person</span>
                                <input
                                    className="input-field block w-full pl-10 pr-3 py-3 rounded text-body-md font-body-md focus:ring-0"
                                    id="fullName"
                                    name="fullName"
                                    placeholder="Jane Doe"
                                    required
                                    type="text"
                                    value={username}
                                    onChange={(e) => setusername(e.target.value)}
                                />
                            </div>
                        </div>
                        {/* Email Field */}
                        <div>
                            <label className="block font-label-caps text-label-caps text-text-muted mb-2 uppercase" htmlFor="email">
                                Business Email
                            </label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">mail</span>
                                <input
                                    className="input-field block w-full pl-10 pr-3 py-3 rounded text-body-md font-body-md focus:ring-0"
                                    id="email"
                                    name="email"
                                    placeholder="jane@company.com"
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setemail(e.target.value)}
                                />
                            </div>
                        </div>
                        {/* Password Field */}
                        <div>
                            <label className="block font-label-caps text-label-caps text-text-muted mb-2 uppercase" htmlFor="password">
                                Password
                            </label>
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
                                <span>Sign Up</span>
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                    </form>
                    {/* Login Link */}
                    <div className="mt-8 text-center border-t border-border-subtle pt-6">
                        <p className="font-body-md text-body-md text-text-muted">
                            Already have an account?{' '}
                            <Link className="text-primary hover:text-primary-fixed-dim font-semibold transition-colors" to="/login">
                                Login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;