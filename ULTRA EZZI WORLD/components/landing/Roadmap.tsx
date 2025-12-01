"use client"

import { motion } from 'framer-motion'

const roadmap = [
    {
        quarter: "Q1 2025",
        title: "Foundation",
        items: ["Game Concept", "Smart Contract Audit", "Website Launch", "Seed Sale"]
    },
    {
        quarter: "Q2 2025",
        title: "Alpha Launch",
        items: ["3D Map Release", "Marketplace Beta", "First NFT Drop", "Staking Live"]
    },
    {
        quarter: "Q3 2025",
        title: "Expansion",
        items: ["Guild System", "PVP Battles", "Mobile App Beta", "CEX Listing"]
    },
    {
        quarter: "Q4 2025",
        title: "Metaverse",
        items: ["VR Support", "Land Expansion", "Cross-chain Bridge", "Global Tournament"]
    }
]

export function Roadmap() {
    return (
        <section className="py-24 bg-background relative">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold mb-16 text-center text-white">Roadmap</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {roadmap.map((phase, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-8 border-l-2 border-primary/30"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_#A855F7]" />
                            <div className="mb-2 text-accent1 font-mono text-sm">{phase.quarter}</div>
                            <h3 className="text-xl font-bold mb-4 text-white">{phase.title}</h3>
                            <ul className="space-y-2">
                                {phase.items.map((item, i) => (
                                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
