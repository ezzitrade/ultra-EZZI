import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SolanaWalletProvider } from '@/components/providers/WalletProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
    title: 'EZZI WORLD | The Ultimate Web3 Gaming Platform',
    description: 'Play, Earn, and Conquer in the EZZI Metaverse. 1000 Buildings, 5 Realms, Infinite Possibilities.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} font-sans bg-background text-text antialiased`}>
                <SolanaWalletProvider>
                    {children}
                </SolanaWalletProvider>
            </body>
        </html>
    )
}
