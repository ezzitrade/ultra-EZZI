# EZZI WORLD - Web3 Gaming Platform

## Overview
EZZI WORLD is a next-generation Web3 gaming platform built on Solana. It features a high-fidelity 3D interactive map, play-to-earn mechanics, and a robust economy.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS, Framer Motion
- **3D Engine**: Babylon.js
- **State Management**: Zustand
- **Web3**: @solana/web3.js, Phantom Wallet Adapter

## Features
- **3D Map**: 1000 interactive buildings across 5 realms.
- **Dashboard**: Real-time player stats and game hub.
- **Quests**: Interactive quest board with rewards.
- **Guilds**: Guild management and browsing.
- **Marketplace**: NFT trading interface.
- **Wallet Integration**: Full Phantom wallet support.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure
- `app/`: Next.js App Router pages.
- `components/`: Reusable UI and Game components.
  - `game/`: Babylon.js 3D components.
  - `landing/`: Landing page sections.
  - `layout/`: Navbar, Footer.
  - `providers/`: Context providers (Wallet).
- `lib/`: Utilities and State Management.

## Deployment
The project is ready for deployment on Vercel.
1. Push to GitHub.
2. Import project in Vercel.
3. Deploy.

## Performance
- Optimized 3D rendering with Instance Rendering.
- Dynamic imports for heavy components.
- TailwindCSS for minimal CSS bundle size.
