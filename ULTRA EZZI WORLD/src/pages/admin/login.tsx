'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AdminLogin() {
    const router = useRouter();
    const [credentials, setCredentials] = useState({
        username: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Default Admin Credentials (Change in production!)
        const ADMIN_USERNAME = 'admin';
        const ADMIN_PASSWORD = 'EZZI@2025Admin!';

        if (
            credentials.username === ADMIN_USERNAME &&
            credentials.password === ADMIN_PASSWORD
        ) {
            // Store in localStorage (in production use secure cookies)
            localStorage.setItem('adminToken', 'admin-token-' + Date.now());
            localStorage.setItem('adminUser', credentials.username);
            router.push('/admin/dashboard');
        } else {
            setError('Invalid credentials');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-darker via-bg-dark to-bg-darker px-4">
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            </div>

            <motion.div
                className="w-full max-w-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Card */}
                <div className="glass p-8 rounded-lg border border-primary/20">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="inline-block mb-4">
                            <Image
                                src="/images/ezzi-logo.jpg"
                                alt="EZZI"
                                width={60}
                                height={60}
                                className="rounded-full neon-glow"
                            />
                        </div>
                        <h1 className="text-3xl font-bold text-primary mb-2">EZZI Admin</h1>
                        <p className="text-text-secondary">Control Panel</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-4">
                        {/* Username */}
                        <div>
                            <label className="block text-sm font-bold text-text-secondary mb-2">
                                Username
                            </label>
                            <input
                                type="text"
                                value={credentials.username}
                                onChange={(e) =>
                                    setCredentials({ ...credentials, username: e.target.value })
                                }
                                placeholder="Enter username"
                                className="w-full px-4 py-3 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary transition-all"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-bold text-text-secondary mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={credentials.password}
                                onChange={(e) =>
                                    setCredentials({ ...credentials, password: e.target.value })
                                }
                                placeholder="Enter password"
                                className="w-full px-4 py-3 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary transition-all"
                            />
                        </div>

                        {/* Error */}
                        {error && (
                            <motion.div
                                className="p-3 rounded-lg bg-error/10 border border-error text-error text-sm"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {error}
                            </motion.div>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-primary text-black rounded-lg font-bold hover:scale-105 transition-transform disabled:opacity-50"
                        >
                            {loading ? '🔄 Logging in...' : '🔐 Login'}
                        </button>
                    </form>

                    {/* Info */}
                    <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                        <p className="text-xs text-text-secondary">
                            <strong>Demo Credentials:</strong>
                            <br />
                            Username: <code className="text-primary">admin</code>
                            <br />
                            Password: <code className="text-primary">EZZI@2025Admin!</code>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
