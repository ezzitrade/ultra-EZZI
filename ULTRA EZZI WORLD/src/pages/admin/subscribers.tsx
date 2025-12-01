'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/Admin/AdminLayout';
import { motion } from 'framer-motion';
import { checkAdminAuth } from '@/lib/adminAuth';
import { useRouter } from 'next/router';

interface Subscriber {
    id: number;
    email: string;
    subscribed: string;
    status: 'active' | 'unsubscribed';
    source: string;
}

export default function SubscribersPage() {
    const router = useRouter();
    const [isAuth, setIsAuth] = useState(false);
    const [subscribers, setSubscribers] = useState<Subscriber[]>([
        {
            id: 1,
            email: 'player1@example.com',
            subscribed: '2025-11-20',
            status: 'active',
            source: 'Landing Page',
        },
        {
            id: 2,
            email: 'player2@example.com',
            subscribed: '2025-11-22',
            status: 'active',
            source: 'Newsletter',
        },
        {
            id: 3,
            email: 'player3@example.com',
            subscribed: '2025-11-23',
            status: 'active',
            source: 'Footer',
        },
        {
            id: 4,
            email: 'player4@example.com',
            subscribed: '2025-11-24',
            status: 'unsubscribed',
            source: 'Landing Page',
        },
    ]);

    const [exportData, setExportData] = useState(false);

    React.useEffect(() => {
        if (!checkAdminAuth()) {
            router.push('/admin/login');
        } else {
            setIsAuth(true);
        }
    }, [router]);

    const handleExport = () => {
        const csvContent = [
            ['Email', 'Subscribed Date', 'Status', 'Source'],
            ...subscribers.map((sub) => [
                sub.email,
                sub.subscribed,
                sub.status,
                sub.source,
            ]),
        ]
            .map((row) => row.join(','))
            .join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'subscribers.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    if (!isAuth) return null;

    const activeCount = subscribers.filter((s) => s.status === 'active').length;
    const totalCount = subscribers.length;

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <motion.div
                    className="flex justify-between items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div>
                        <h1 className="text-3xl font-bold mb-2">
                            Email <span className="text-primary">Subscribers</span>
                        </h1>
                        <p className="text-text-secondary">
                            Active: {activeCount} / Total: {totalCount}
                        </p>
                    </div>
                    <motion.button
                        onClick={handleExport}
                        className="px-6 py-3 bg-primary text-black rounded-lg font-bold hover:scale-105 transition-transform"
                        whileHover={{ scale: 1.05 }}
                    >
                        📥 Export CSV
                    </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    {[
                        {
                            label: 'Total Subscribers',
                            value: totalCount,
                            icon: '📧',
                        },
                        {
                            label: 'Active',
                            value: activeCount,
                            icon: '🟢',
                        },
                        {
                            label: 'Unsubscribed',
                            value: totalCount - activeCount,
                            icon: '🔴',
                        },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            className="glass p-6 rounded-lg border border-primary/20"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-text-secondary text-sm">{stat.label}</p>
                                    <p className="text-3xl font-bold text-primary mt-2">
                                        {stat.value}
                                    </p>
                                </div>
                                <span className="text-4xl">{stat.icon}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Subscribers Table */}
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
                                    <th className="px-6 py-3 text-left text-sm font-bold">Email</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">
                                        Subscribed
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Source</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-bold">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/20">
                                {subscribers.map((subscriber) => (
                                    <motion.tr
                                        key={subscriber.id}
                                        className="hover:bg-primary/5 transition-all"
                                        whileHover={{ scale: 1.01 }}
                                    >
                                        <td className="px-6 py-4 font-medium">{subscriber.email}</td>
                                        <td className="px-6 py-4 text-text-secondary text-sm">
                                            {subscriber.subscribed}
                                        </td>
                                        <td className="px-6 py-4 text-text-secondary text-sm">
                                            {subscriber.source}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-bold ${subscriber.status === 'active'
                                                        ? 'bg-success/20 text-success'
                                                        : 'bg-error/20 text-error'
                                                    }`}
                                            >
                                                {subscriber.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button className="px-3 py-1 rounded-lg bg-primary/20 border border-primary/50 text-primary text-xs font-bold hover:bg-primary/30 transition-all">
                                                    📧 Email
                                                </button>
                                                <button className="px-3 py-1 rounded-lg bg-error/20 border border-error/50 text-error text-xs font-bold hover:bg-error/30 transition-all">
                                                    🗑️ Remove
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
