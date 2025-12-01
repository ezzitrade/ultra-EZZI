'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import AdminLayout from '@/components/Admin/AdminLayout';
import { motion } from 'framer-motion';
import { checkAdminAuth } from '@/lib/adminAuth';

interface DashboardStats {
    totalUsers: number;
    totalCharacters: number;
    totalEarnings: number;
    activeNow: number;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [isAuth, setIsAuth] = useState(false);
    const [stats, setStats] = useState<DashboardStats>({
        totalUsers: 50262,
        totalCharacters: 7523,
        totalEarnings: 937085.54,
        activeNow: 12453,
    });

    useEffect(() => {
        if (!checkAdminAuth()) {
            router.push('/admin/login');
        } else {
            setIsAuth(true);
        }
    }, [router]);

    if (!isAuth) return null;

    return (
        <AdminLayout>
            <div className="space-y-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl font-bold mb-2">
                        Admin <span className="text-primary">Dashboard</span>
                    </h1>
                    <p className="text-text-secondary">Welcome back, Admin! 👋</p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ staggerChildren: 0.1 }}
                >
                    {[
                        { label: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: '👥', color: 'primary' },
                        { label: 'Characters', value: stats.totalCharacters.toLocaleString(), icon: '🎮', color: 'accent' },
                        { label: 'Total Revenue', value: `$${stats.totalEarnings.toFixed(0)}`, icon: '💰', color: 'secondary' },
                        { label: 'Active Now', value: stats.activeNow.toLocaleString(), icon: '🔥', color: 'warning' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            className="glass p-6 rounded-lg border border-primary/20"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-text-secondary text-sm mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                                </div>
                                <span className="text-4xl">{stat.icon}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {[
                        { label: 'Manage Users', path: '/admin/users', icon: '👥' },
                        { label: 'Marketplace', path: '/admin/marketplace', icon: '🛍️' },
                        { label: 'Email Subscribers', path: '/admin/subscribers', icon: '📧' },
                    ].map((action, i) => (
                        <motion.a
                            key={i}
                            href={action.path}
                            className="glass p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition-all cursor-pointer group"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="text-center">
                                <div className="text-5xl mb-3 group-hover:scale-125 transition-transform">{action.icon}</div>
                                <h3 className="font-bold text-white">{action.label}</h3>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    className="glass p-6 rounded-lg border border-primary/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
                    <div className="space-y-3">
                        {[
                            '🟢 50 new users joined',
                            '💰 $12,450 earned in last hour',
                            '🎮 15 new characters added',
                            '📧 250 new email subscribers',
                            '🔄 System running smoothly',
                        ].map((activity, i) => (
                            <div key={i} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/10 transition-all">
                                <span>{activity}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
}
