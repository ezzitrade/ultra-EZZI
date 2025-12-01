"use client"

import { Navbar } from '@/components/layout/Navbar'
import { motion } from 'framer-motion'
import { useState } from 'react'

const items = [
    { id: 1, name: "Cyber Apartment", type: "Building", price: 500, image: "🏢" },
    { id: 2, name: "Neon Katana", type: "Item", price: 150, image: "⚔️" },
    { id: 3, name: "Hover Bike", type: "Vehicle", price: 1200, image: "🏍️" },
    { id: 4, name: "Mystic Crystal", type: "Resource", price: 50, image: "💎" },
    { id: 5, name: "Factory Unit", type: "Building", price: 2000, image: "🏭" },
    { id: 6, name: "Golden Skin", type: "Cosmetic", price: 300, image: "👕" },
]

export default function Marketplace() {
    const [filter, setFilter] = useState('All')

    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-4xl font-bold mb-8 text-white">Marketplace</h1>

                {/* Filters */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                    {['All', 'Building', 'Item', 'Vehicle', 'Cosmetic'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === f ? 'bg-primary text-white' : 'bg-surface text-gray-400 hover:bg-surface/80'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {items.filter(i => filter === 'All' || i.type === filter).map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass p-4 rounded-xl group hover:bg-white/5 transition-colors"
                        >
                            <div className="aspect-square bg-black/20 rounded-lg mb-4 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                                {item.image}
                            </div>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-white">{item.name}</h3>
                                    <p className="text-xs text-gray-400">{item.type}</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <span className="text-accent2 font-bold">{item.price} EZZI</span>
                                <button className="px-3 py-1 bg-white/10 hover:bg-primary text-white text-sm rounded transition-colors">
                                    Buy
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
