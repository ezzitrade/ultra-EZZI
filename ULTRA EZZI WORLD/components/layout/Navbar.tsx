"use client"

import Link from 'next/link'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Quests', href: '/quests' },
    { name: 'Guilds', href: '/guilds' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Leaderboard', href: '/leaderboard' },
]

export function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent1">
                        EZZI WORLD
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === item.href ? "text-primary" : "text-gray-400"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <WalletMultiButton className="!bg-primary hover:!bg-primary/80 !h-10 !px-4 !rounded-lg !font-medium" />
                </div>
            </div>
        </nav>
    )
}
