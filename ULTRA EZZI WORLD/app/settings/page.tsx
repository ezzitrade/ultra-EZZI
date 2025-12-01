"use client"

import { Navbar } from '@/components/layout/Navbar'
import { useGameStore } from '@/lib/store'

export default function Settings() {
    const { player } = useGameStore()

    return (
        <div className="min-h-screen bg-background text-text">
            <Navbar />
            <div className="container mx-auto px-4 pt-24">
                <h1 className="text-4xl font-bold mb-8 text-white">Settings</h1>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Profile Settings */}
                    <div className="glass p-6 rounded-xl">
                        <h2 className="text-xl font-bold text-white mb-6">Profile</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Username</label>
                                <input
                                    type="text"
                                    defaultValue={player.username}
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                                />
                            </div>
                            <button className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-lg transition-colors">
                                Save Changes
                            </button>
                        </div>
                    </div>

                    {/* Game Preferences */}
                    <div className="glass p-6 rounded-xl">
                        <h2 className="text-xl font-bold text-white mb-6">Preferences</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-300">Sound Effects</span>
                                <input type="checkbox" defaultChecked className="toggle" />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-300">Background Music</span>
                                <input type="checkbox" defaultChecked className="toggle" />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-300">Notifications</span>
                                <input type="checkbox" defaultChecked className="toggle" />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-300">High Quality Graphics</span>
                                <input type="checkbox" defaultChecked className="toggle" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
