'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/Admin/AdminLayout';
import { motion } from 'framer-motion';
import { checkAdminAuth } from '@/lib/adminAuth';
import { useRouter } from 'next/router';

interface User {
    id: number;
    username: string;
    email: string;
    wallet: string;
    joined: string;
    earnings: number;
    status: 'active' | 'inactive' | 'banned';
}

export default function UsersPage() {
    const router = useRouter();
    const [isAuth, setIsAuth] = useState(false);
    const [users, setUsers] = useState<User[]>([
        {
            id: 1,
            username: 'Player_123',
            email: 'player@email.com',
            wallet: '5KkJ...7mxP',
            joined: '2025-11-20',
            earnings: 12450.50,
            status: 'active',
        },
        {
            id: 2,
            username: 'Gamer_456',
            email: 'gamer@email.com',
            wallet: '9DkL...2nqR',
            joined: '2025-11-25',
            earnings: 8920.75,
            status: 'active',
        },
        {
            id: 3,
            username: 'Trader_789',
            email: 'trader@email.com',
            wallet: '3FmP...5xvW',
            joined: '2025-11-18',
            earnings: 15670.25,
            status: 'active',
        },
    ]);

    const [filter, setFilter] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        if (!checkAdminAuth()) {
            router.push('/admin/login');
        } else {
            setIsAuth(true);
        }
    }, [router]);

    if (!isAuth) return null;

    const filteredUsers = users.filter((user) => {
        const matchesFilter = filter === 'all' || user.status === filter;
        const matchesSearch =
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl font-bold mb-2">
                        User <span className="text-primary">Management</span>
                    </h1>
                    <p className="text-text-secondary">Total Users: {users.length}</p>
                </motion.div>

                {/* Controls */}
                <motion.div
                    className="glass p-6 rounded-lg border border-primary/20 space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="px-4 py-2 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary"
                        />

                        {/* Filter */}
                        <div className="flex gap-2">
                            {['all', 'active', 'inactive', 'banned'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilter(status)}
                                    className={`px-4 py-2 rounded-lg font-bold transition-all ${filter === status
                                            ? 'bg-primary text-black'
                                            : 'glass border border-primary/20 text-primary hover:border-primary/50'
                                        }`}
                                >
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Users Table */}
                <motion.div
                    className="glass rounded-lg border border-primary/20 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-primary/10 border-b border-primary/20">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Username</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Email</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Wallet</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Joined</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Earnings</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/20">
                                {filteredUsers.map((user) => (
                                    <motion.tr
                                        key={user.id}
                                        className="hover:bg-primary/5 transition-all"
                                        whileHover={{ scale: 1.01 }}
                                    >
                                        <td className="px-6 py-4 font-medium">{user.username}</td>
                                        <td className="px-6 py-4 text-text-secondary text-sm">{user.email}</td>
                                        <td className="px-6 py-4 text-text-secondary text-sm">{user.wallet}</td>
                                        <td className="px-6 py-4 text-text-secondary text-sm">{user.joined}</td>
                                        <td className="px-6 py-4 font-bold text-primary">${user.earnings.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-bold ${user.status === 'active'
                                                        ? 'bg-success/20 text-success'
                                                        : user.status === 'inactive'
                                                            ? 'bg-warning/20 text-warning'
                                                            : 'bg-error/20 text-error'
                                                    }`}
                                            >
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button className="px-3 py-1 rounded-lg bg-primary/20 border border-primary/50 text-primary text-xs font-bold hover:bg-primary/30 transition-all">
                                                    Edit
                                                </button>
                                                <button className="px-3 py-1 rounded-lg bg-error/20 border border-error/50 text-error text-xs font-bold hover:bg-error/30 transition-all">
                                                    Ban
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
}
