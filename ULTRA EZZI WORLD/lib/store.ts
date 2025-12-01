import { create } from 'zustand'

// Types
export interface PlayerData {
    id: string
    username: string
    level: number
    balance: number // EZZI tokens
    totalEarnings: number
    walletAddress: string | null
}

export interface GameState {
    activeRealm: 'Forest' | 'Desert' | 'Ice' | 'Volcano' | 'Mystical'
    selectedBuildingId: string | null
    isQuestModalOpen: boolean
    isMarketplaceModalOpen: boolean
    isSettingsModalOpen: boolean
}

interface StoreState {
    player: PlayerData
    game: GameState

    // Actions
    setPlayer: (player: Partial<PlayerData>) => void
    setWalletAddress: (address: string | null) => void
    setActiveRealm: (realm: GameState['activeRealm']) => void
    setSelectedBuilding: (id: string | null) => void
    toggleQuestModal: (isOpen: boolean) => void
    toggleMarketplaceModal: (isOpen: boolean) => void
    toggleSettingsModal: (isOpen: boolean) => void
}

export const useGameStore = create<StoreState>((set) => ({
    player: {
        id: 'guest',
        username: 'Guest Player',
        level: 1,
        balance: 0,
        totalEarnings: 0,
        walletAddress: null,
    },
    game: {
        activeRealm: 'Forest',
        selectedBuildingId: null,
        isQuestModalOpen: false,
        isMarketplaceModalOpen: false,
        isSettingsModalOpen: false,
    },

    setPlayer: (player) =>
        set((state) => ({ player: { ...state.player, ...player } })),

    setWalletAddress: (address) =>
        set((state) => ({ player: { ...state.player, walletAddress: address } })),

    setActiveRealm: (realm) =>
        set((state) => ({ game: { ...state.game, activeRealm: realm } })),

    setSelectedBuilding: (id) =>
        set((state) => ({ game: { ...state.game, selectedBuildingId: id } })),

    toggleQuestModal: (isOpen) =>
        set((state) => ({ game: { ...state.game, isQuestModalOpen: isOpen } })),

    toggleMarketplaceModal: (isOpen) =>
        set((state) => ({ game: { ...state.game, isMarketplaceModalOpen: isOpen } })),

    toggleSettingsModal: (isOpen) =>
        set((state) => ({ game: { ...state.game, isSettingsModalOpen: isOpen } })),
}))
