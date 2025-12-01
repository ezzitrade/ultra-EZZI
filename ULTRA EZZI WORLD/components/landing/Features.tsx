"use client"

import { motion } from 'framer-motion'

const features = [
    {
        title: "3D Interactive Map",
        description: "Explore 5 unique realms with over 1000 interactive buildings in high-fidelity 3D.",
        icon: "🌍"
    },
    {
        title: "Play to Earn",
        description: "Complete quests, win battles, and trade NFTs to earn real value in EZZI tokens.",
        icon: "💰"
    },
    {
        title: "Guild Wars",
        description: "Form alliances, build your army, and conquer territories in epic guild battles.",
        icon: "⚔️"
    },
    {
        title: "NFT Marketplace",
        description: "Trade characters, buildings, and items with other players in a decentralized market.",
        icon: "🏪"
    }
]

export function Features() {
    return (
        <section className="py-24 bg-surface/50 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Game Features</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Experience the next generation of blockchain gaming with features designed for fun and profit.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-8 rounded-2xl hover:bg-white/5 transition-colors group"
                        >
                            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
