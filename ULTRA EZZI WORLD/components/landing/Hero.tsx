"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent1/20 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent1 to-accent2">
                            BUILD. BATTLE. EARN.
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        The ultimate Web3 gaming platform. Own land, complete quests, and conquer the metaverse in a stunning 3D open world.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link href="/dashboard">
                            <button className="px-8 py-4 bg-primary hover:bg-primary/80 text-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                                PLAY NOW 🚀
                            </button>
                        </Link>
                        <button className="px-8 py-4 bg-surface border border-white/10 hover:bg-white/5 text-white rounded-full font-bold text-lg transition-all">
                            READ WHITEPAPER
                        </button>
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 border-t border-white/10 pt-12"
                >
                    <div>
                        <h3 className="text-4xl font-bold text-white">1000+</h3>
                        <p className="text-gray-400">Unique Buildings</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold text-white">$937K</h3>
                        <p className="text-gray-400">Monthly Revenue</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold text-white">50K+</h3>
                        <p className="text-gray-400">Active Players</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold text-white">5</h3>
                        <p className="text-gray-400">Unique Realms</p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
