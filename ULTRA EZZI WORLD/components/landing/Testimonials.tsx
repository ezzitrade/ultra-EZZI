"use client"

export function Testimonials() {
    const testimonials = [
        { name: "CryptoKing", role: "Guild Leader", text: "The best Web3 game I've played. The 3D map is incredible and the earning potential is real." },
        { name: "NFT_Hunter", role: "Collector", text: "Finally a game with actual gameplay. The graphics are AAA quality." },
        { name: "SolanaWhale", role: "Investor", text: "EZZI World is going to the moon. The tokenomics are solid and the team delivers." },
    ]

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold mb-16 text-center text-white">Player Reviews</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="glass p-8 rounded-xl relative">
                            <div className="absolute -top-4 -left-4 text-6xl text-primary opacity-50">"</div>
                            <p className="text-gray-300 mb-6 relative z-10">{t.text}</p>
                            <div>
                                <div className="font-bold text-white">{t.name}</div>
                                <div className="text-sm text-accent1">{t.role}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
