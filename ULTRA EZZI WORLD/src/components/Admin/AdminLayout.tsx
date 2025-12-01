'use client';

import React, { ReactNode, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface AdminLayoutProps {
    children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        router.push('/admin/login');
    };

    const menuItems = [
        { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
        { label: 'Users', path: '/admin/users', icon: '👥' },
        { label: 'Marketplace', path: '/admin/marketplace', icon: '🛍️' },
        { label: 'Subscribers', path: '/admin/subscribers', icon: '📧' },
        { label: 'Analytics', path: '/admin/analytics', icon: '📈' },
    ];

    return (
        <div className="min-h-screen bg-bg-darker flex">
            {/* Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        className="w-64 bg-bg-dark border-r border-primary/20 p-6 fixed left-0 top-0 h-screen overflow-y-auto"
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Logo */}
                        <div className="flex items-center space-x-2 mb-8 pb-8 border-b border-primary/20">
                            <Image
                                src="/images/ezzi-logo.jpg"
                                alt="EZZI"
                                width={40}
                                height={40}
                                className="rounded-full"
                            />
                            <div>
                                <p className="font-bold text-primary">EZZI</p>
                                <p className="text-xs text-text-secondary">Admin</p>
                            </div>
                        </div>

                        {/* Menu */}
                        <div className="space-y-2 mb-8">
                            {menuItems.map((item) => (
                                <Link key={item.path} href={item.path}>
                                    <motion.div
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${router.pathname === item.path
                                                ? 'bg-primary/20 border border-primary/50'
                                                : 'hover:bg-primary/10'
                                            }`}
                                        whileHover={{ x: 5 }}
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>

                        {/* Logout */}
                        <motion.button
                            onClick={handleLogout}
                            className="w-full px-4 py-3 bg-error/10 border border-error rounded-lg text-error font-bold hover:bg-error/20 transition-all"
                            whileHover={{ scale: 1.05 }}
                        >
                            🚪 Logout
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
                {/* Top Bar */}
                <div className="bg-bg-dark border-b border-primary/20 px-8 py-4 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-primary/10 rounded-lg transition-all"
                        >
                            {sidebarOpen ? '◀' : '▶'}
                        </button>
                        <h2 className="text-xl font-bold">EZZI Admin Control Panel</h2>
                    </div>
                    <div className="text-text-secondary">
                        {new Date().toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">{children}</div>
            </div>
        </div>
    );
};

export default AdminLayout;
