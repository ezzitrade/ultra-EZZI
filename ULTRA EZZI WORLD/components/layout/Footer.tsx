import Link from 'next/link'

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background py-12">
            <div className="container mx-auto px-4">
                <div className="grid gap-8 md:grid-cols-4">
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">EZZI WORLD</h3>
                        <p className="text-sm text-gray-400">
                            The ultimate Web3 gaming platform. Build, battle, and earn in the metaverse.
                        </p>
                    </div>

                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase text-gray-300">Game</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/dashboard" className="hover:text-primary">Dashboard</Link></li>
                            <li><Link href="/quests" className="hover:text-primary">Quests</Link></li>
                            <li><Link href="/guilds" className="hover:text-primary">Guilds</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase text-gray-300">Community</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary">Discord</a></li>
                            <li><a href="#" className="hover:text-primary">Twitter</a></li>
                            <li><a href="#" className="hover:text-primary">Telegram</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 text-sm font-semibold uppercase text-gray-300">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} EZZI WORLD. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
