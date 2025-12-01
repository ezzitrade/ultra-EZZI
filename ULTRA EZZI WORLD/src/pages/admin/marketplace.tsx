'use client';

import React, { useState } from 'react';
import AdminLayout from '@/components/Admin/AdminLayout';
import { motion } from 'framer-motion';
import { checkAdminAuth } from '@/lib/adminAuth';
import { useRouter } from 'next/router';
import Image from 'next/image';

interface MarketplaceItem {
    id: number;
    name: string;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    price: number;
    image: string;
    created: string;
    sales: number;
}

export default function MarketplacePage() {
    const router = useRouter();
    const [isAuth, setIsAuth] = useState(false);
    const [items, setItems] = useState<MarketplaceItem[]>([
        {
            id: 1,
            name: 'Common Building',
            rarity: 'common',
            price: 10,
            image: '/images/common3.jpg',
            created: '2025-11-20',
            sales: 245,
        },
        {
            id: 2,
            name: 'Rare Tower',
            rarity: 'rare',
            price: 50,
            image: '/images/rara4.jpg',
            created: '2025-11-22',
            sales: 89,
        },
        {
            id: 3,
            name: 'Epic Castle',
            rarity: 'epic',
            price: 200,
            image: '/images/epice2.jpg',
            created: '2025-11-24',
            sales: 34,
        },
    ]);

    const [showAddForm, setShowAddForm] = useState(false);
    const [newItem, setNewItem] = useState({
        name: '',
        rarity: 'common' as const,
        price: 0,
        image: '',
    });

    React.useEffect(() => {
        if (!checkAdminAuth()) {
            router.push('/admin/login');
        } else {
            setIsAuth(true);
        }
    }, [router]);

    const handleAddItem = (e: React.FormEvent) => {
        e.preventDefault();
        const item: MarketplaceItem = {
            id: items.length + 1,
            ...newItem,
            created: new Date().toISOString().split('T')[0],
            sales: 0,
        };
        setItems([...items, item]);
        setNewItem({ name: '', rarity: 'common', price: 0, image: '' });
        setShowAddForm(false);
    };

    const handleDeleteItem = (id: number) => {
        setItems(items.filter((item) => item.id !== id));
    };

    if (!isAuth) return null;

    const rarityColors = {
        common: '#00ff88',
        rare: '#ff006e',
        epic: '#00d9ff',
        legendary: '#ffa500',
    };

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
                            Marketplace <span className="text-primary">Management</span>
                        </h1>
                        <p className="text-text-secondary">Items: {items.length}</p>
                    </div>
                    <motion.button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="px-6 py-3 bg-primary text-black rounded-lg font-bold hover:scale-105 transition-transform"
                        whileHover={{ scale: 1.05 }}
                    >
                        ➕ Add New Item
                    </motion.button>
                </motion.div>

                {/* Add Form */}
                {showAddForm && (
                    <motion.form
                        onSubmit={handleAddItem}
                        className="glass p-6 rounded-lg border border-primary/20 space-y-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Name */}
                            <input
                                type="text"
                                placeholder="Item Name"
                                value={newItem.name}
                                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                required
                                className="px-4 py-2 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary"
                            />

                            {/* Rarity */}
                            <select
                                value={newItem.rarity}
                                onChange={(e) =>
                                    setNewItem({
                                        ...newItem,
                                        rarity: e.target.value as any,
                                    })
                                }
                                className="px-4 py-2 rounded-lg glass border border-primary/20 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="common">Common</option>
                                <option value="rare">Rare</option>
                                <option value="epic">Epic</option>
                                <option value="legendary">Legendary</option>
                            </select>

                            {/* Price */}
                            <input
                                type="number"
                                placeholder="Price (EZZI)"
                                value={newItem.price}
                                onChange={(e) =>
                                    setNewItem({ ...newItem, price: parseFloat(e.target.value) })
                                }
                                required
                                className="px-4 py-2 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary"
                            />

                            {/* Image URL */}
                            <input
                                type="text"
                                placeholder="Image URL"
                                value={newItem.image}
                                onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                                className="px-4 py-2 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-primary text-black rounded-lg font-bold hover:scale-105 transition-transform"
                            >
                                Save Item
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="px-6 py-2 glass border border-primary/20 rounded-lg font-bold hover:border-primary/50 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.form>
                )}

                {/* Items Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ staggerChildren: 0.1 }}
                >
                    {items.map((item) => (
                        <motion.div
                            key={item.id}
                            className="glass p-4 rounded-lg border border-primary/20 group"
                            whileHover={{ scale: 1.05 }}
                        >
                            {/* Image */}
                            <div className="relative w-full h-40 rounded-lg overflow-hidden mb-4">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform"
                                />
                            </div>

                            {/* Info */}
                            <h3 className="font-bold text-lg mb-2">{item.name}</h3>

                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">Rarity</span>
                                    <span
                                        className="font-bold"
                                        style={{ color: rarityColors[item.rarity] }}
                                    >
                                        {item.rarity}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">Price</span>
                                    <span className="font-bold text-primary">{item.price} EZZI</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">Sales</span>
                                    <span className="font-bold">{item.sales}</span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button className="flex-1 px-3 py-2 bg-primary/20 border border-primary/50 rounded-lg text-primary text-sm font-bold hover:bg-primary/30 transition-all">
                                    ✏️ Edit
                                </button>
                                <button
                                    onClick={() => handleDeleteItem(item.id)}
                                    className="flex-1 px-3 py-2 bg-error/20 border border-error/50 rounded-lg text-error text-sm font-bold hover:bg-error/30 transition-all"
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </AdminLayout>
    );
}
