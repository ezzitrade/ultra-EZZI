"use client"

import { motion } from 'framer-motion'

export function Vesting() {
    return (
        <section className="py-24 bg-surface/30">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <h2 className="text-4xl font-bold mb-6 text-white">Token Vesting</h2>
                        <p className="text-gray-400 mb-8">
                            Our transparent vesting schedule ensures long-term sustainability and commitment from the team and investors.
                        </p>

                        <div className="space-y-6">
                            {[
                                { label: "Team & Advisors", percent: "15%", period: "24 Months" },
                                { label: "Marketing", percent: "10%", period: "12 Months" },
                                { label: "Play-to-Earn", percent: "40%", period: "60 Months" },
                                { label: "Liquidity", percent: "15%", period: "Locked" },
                            ].map((item, i) => (
                                <div key={i} className="glass p-4 rounded-lg">
                                    <div className="flex justify-between mb-2">
                                        <span className="font-bold text-white">{item.label}</span>
                                        <span className="text-accent1">{item.percent}</span>
                                    </div>
                                    <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: item.percent }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-primary to-accent1"
                                        />
                                    </div>
                                    <div className="text-right text-xs text-gray-500 mt-1">Vesting: {item.period}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        {/* Simple Chart Visualization */}
                        <div className="aspect-square relative rounded-full border-8 border-surface p-8">
                            <div className="absolute inset-0 rounded-full border-[20px] border-primary/20" />
                            <div className="absolute inset-0 rounded-full border-[20px] border-accent1/20 rotate-45" />
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-5xl font-bold text-white">1B</span>
                                <span className="text-gray-400">Total Supply</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
