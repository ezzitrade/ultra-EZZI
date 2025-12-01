"use client"

import dynamic from 'next/dynamic'
import { Navbar } from '@/components/layout/Navbar'
import { useGameStore } from '@/lib/store'
import { motion } from 'framer-motion'

// Dynamically import Map3D with no SSR to avoid window is not defined errors
const Map3D = dynamic(() => import('@/components/game/Map3D'), {
    ssr: false,
    loading: () => <div className="w-full h-screen bg-black flex items-center justify-center text-primary">Loading Metaverse...</div>
})

export default function Dashboard() {
    const { player, game } = useGameStore()

    return (
        <div className="min-h-screen bg-background text-text overflow-hidden">
            <Navbar />

            <main className="relative h-screen pt-16">
                {/* 3D Map Layer */}
                <div className="absolute inset-0 z-0">
                    <Map3D />
                </div>

                {/* HUD Overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none p-6 flex flex-col justify-between">

                    {/* Top Stats Bar */}
                    <div className="flex justify-between items-start pointer-events-auto">
                        <div className="glass p-4 rounded-xl flex gap-6">
                            <div>
                                <p className="text-xs text-gray-400 uppercase">Balance</p>
                                <p className="text-xl font-bold text-accent2">{player.balance.toLocaleString()} EZZI</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase">Earnings/Day</p>
                                <p className="text-xl font-bold text-green-400">+{player.totalEarnings.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase">Level</p>
                                <p className="text-xl font-bold text-accent1">{player.level}</p>
                            </div>
                        </div>

                        <div className="glass p-4 rounded-xl">
                            <p className="text-xs text-gray-400 uppercase mb-2">Current Realm</p>
                            <div className="flex gap-2">
                                {['Forest', 'Desert', 'Ice', 'Volcano', 'Mystical'].map((realm) => (
                                    <button
                                        key={realm}
                                        onClick={() => useGameStore.getState().setActiveRealm(realm as any)}
                                        className={`px-3 py-1 rounded text-xs font-bold transition-all ${game.activeRealm === realm
                                                ? 'bg-primary text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]'
                                                : 'bg-surface text-gray-400 hover:bg-surface/80'
                                            }`}
                                    >
                                        {realm}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex justify-center gap-4 pointer-events-auto mb-8">
                        <button className="glass px-8 py-3 rounded-full font-bold text-white hover:bg-primary/20 transition-all hover:scale-105 border-primary/50">
                            ⚔️ Play Quest
                        </button>
                        <button className="glass px-8 py-3 rounded-full font-bold text-white hover:bg-accent1/20 transition-all hover:scale-105 border-accent1/50">
                            🏰 My Guild
                        </button>
                        <button className="glass px-8 py-3 rounded-full font-bold text-white hover:bg-accent2/20 transition-all hover:scale-105 border-accent2/50">
                            🏪 Marketplace
                        </button>
                    </div>

                    {/* Selected Building Info */}
                    {game.selectedBuildingId && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute bottom-24 right-6 glass p-6 rounded-xl w-80 pointer-events-auto"
                        >
                            <h3 className="text-xl font-bold text-primary mb-2">Residential Block</h3>
                            <p className="text-sm text-gray-300 mb-4">ID: {game.selectedBuildingId}</p>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Owner:</span>
                                    <span className="text-white">Unclaimed</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Price:</span>
                                    <span className="text-accent2">500 EZZI</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">ROI:</span>
                                    <span className="text-green-400">12% / month</span>
                                </div>
                            </div>
                            <button className="w-full mt-4 bg-primary hover:bg-primary/80 text-white font-bold py-2 rounded-lg transition-colors">
                                Buy Property
                            </button>
                        </motion.div>
                    )}

                </div>
            </main>
        </div>
    )
}
