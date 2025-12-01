"use client"

import { Navbar } from '@/components/layout/Navbar'
import { motion } from 'framer-motion'

const quests = [
    { id: 1, title: "First Steps", desc: "Visit the Forest Realm and claim your first building.", reward: "100 EZZI", difficulty: "Easy", progress: 0 },
    { id: 2, title: "Market Mogul", desc: "Trade 5 items on the marketplace.", reward: "500 EZZI", difficulty: "Medium", progress: 20 },
    { id: 3, title: "Guild Warrior", desc: "Win 3 guild battles.", reward: "1000 EZZI", difficulty: "Hard", progress: 0 },
    { id: 4, title: "Collector", desc: "Own 10 unique buildings.", reward: "Rare NFT", difficulty: "Hard", progress: 50 },
]

export default function Quests() {
    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-4xl font-bold mb-8 text-white">Quest Board</h1>

                <div className="grid md:grid-cols-2 gap-6">
                    {quests.map((quest, i) => (
                        <motion.div
                            key={quest.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-6 rounded-xl relative overflow-hidden group hover:bg-white/5 transition-colors"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{quest.title}</h3>
                                    <span className={`text-xs px-2 py-1 rounded ${quest.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                                            quest.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {quest.difficulty}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-gray-400">Reward</div>
                                    <div className="text-accent2 font-bold">{quest.reward}</div>
                                </div>
                            </div>

                            <p className="text-gray-300 mb-6">{quest.desc}</p>

                            <div className="relative pt-4">
                                <div className="flex justify-between text-xs text-gray-500 mb-1">
                                    <span>Progress</span>
                                    <span>{quest.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary transition-all duration-1000"
                                        style={{ width: `${quest.progress}%` }}
                                    />
                                </div>
                            </div>

                            <button className="mt-6 w-full py-2 bg-white/5 hover:bg-primary hover:text-white rounded-lg transition-colors text-gray-300">
                                {quest.progress === 100 ? 'Claim Reward' : 'Start Quest'}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
