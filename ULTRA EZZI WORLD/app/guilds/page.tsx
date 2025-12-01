"use client"

import { Navbar } from '@/components/layout/Navbar'
import { motion } from 'framer-motion'

const guilds = [
    { id: 1, name: "Crypto Knights", members: 128, power: 5400, rank: 1 },
    { id: 2, name: "Solana Surfers", members: 85, power: 3200, rank: 2 },
    { id: 3, name: "Meta Builders", members: 240, power: 2800, rank: 3 },
    { id: 4, name: "Diamond Hands", members: 42, power: 1500, rank: 4 },
]

export default function Guilds() {
    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-white">Guilds</h1>
                    <button className="px-6 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg font-bold transition-colors">
                        Create Guild
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* My Guild Panel */}
                    <div className="lg:col-span-1">
                        <div className="glass p-6 rounded-xl h-full">
                            <h2 className="text-xl font-bold text-white mb-4">My Guild</h2>
                            <div className="text-center py-12 text-gray-400">
                                <div className="text-6xl mb-4">🛡️</div>
                                <p>You haven't joined a guild yet.</p>
                                <button className="mt-4 text-primary hover:underline">Find a Guild</button>
                            </div>
                        </div>
                    </div>

                    {/* Guild Browser */}
                    <div className="lg:col-span-2">
                        <div className="space-y-4">
                            {guilds.map((guild, i) => (
                                <motion.div
                                    key={guild.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-xl font-bold text-white">
                                            #{guild.rank}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{guild.name}</h3>
                                            <p className="text-sm text-gray-400">{guild.members} Members • Power: {guild.power}</p>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg transition-colors">
                                        Join
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
