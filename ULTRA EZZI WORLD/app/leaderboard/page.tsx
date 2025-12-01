"use client"

import { Navbar } from '@/components/layout/Navbar'

const leaderboard = [
    { rank: 1, player: "CryptoKing", earnings: "1,250,000", buildings: 45 },
    { rank: 2, player: "MetaWhale", earnings: "980,000", buildings: 32 },
    { rank: 3, player: "BlockMaster", earnings: "850,000", buildings: 28 },
    { rank: 4, player: "NFT_Hunter", earnings: "720,000", buildings: 25 },
    { rank: 5, player: "SolanaDev", earnings: "650,000", buildings: 20 },
]

export default function Leaderboard() {
    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-4xl font-bold mb-8 text-white">Leaderboard</h1>

                <div className="glass rounded-xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-sm uppercase">
                            <tr>
                                <th className="p-6">Rank</th>
                                <th className="p-6">Player</th>
                                <th className="p-6 text-right">Total Earnings (EZZI)</th>
                                <th className="p-6 text-right">Buildings Owned</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {leaderboard.map((entry) => (
                                <tr key={entry.rank} className="hover:bg-white/5 transition-colors">
                                    <td className="p-6 font-bold text-accent1">#{entry.rank}</td>
                                    <td className="p-6 font-bold text-white">{entry.player}</td>
                                    <td className="p-6 text-right text-green-400 font-mono">{entry.earnings}</td>
                                    <td className="p-6 text-right text-gray-300">{entry.buildings}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
