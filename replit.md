# Kuru Exchange - DEX Clone

## Overview
A decentralized exchange (DEX) clone inspired by kuru.io, featuring both a simple token swap interface ("Lite" mode) and an advanced token discovery terminal ("Pro" mode). The application showcases modern crypto exchange design patterns with a beautiful purple/blue gradient color scheme.

## Project Architecture

### Frontend Stack
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI components
- Tailwind CSS for styling
- Inter font (UI) + JetBrains Mono (data/numbers)

### Backend Stack
- Express.js API server
- In-memory storage (MemStorage)
- RESTful API endpoints for tokens and swaps

### Design System
- Primary color: Purple (#A855F7 / 262 83% 58%)
- Secondary charts colors: Blue spectrum
- Dark/Light mode support
- Consistent spacing, typography, and interactions
- Professional crypto exchange aesthetic

## Features

### Lite Mode (Swap Interface)
- Simple token swap interface at `/swap`
- Token selector with search functionality
- Quick percentage buttons (50%, 100%)
- Real-time swap rate calculation
- Beautiful token logos with gradient fallbacks
- Responsive card-based layout

### Pro Mode (Discovery Table)
- Token discovery table at `/discover`
- Trending vs New token filters
- Time interval filters (5m, 1h, 6h, 24h)
- Comprehensive token data display:
  - Token info with logos
  - Age, Price, 24h Change
  - Market Cap, Volume, Liquidity
- Quick buy buttons for each token
- Sortable and responsive table design

### Global Features
- Sticky header with mode toggle (Lite/Pro)
- Theme toggle (Dark/Light mode) with localStorage persistence
- Wallet connection modal (mocked for MVP)
- Toast notifications for actions
- Fully responsive design
- Smooth hover/active interactions with elevation system
- Beautiful loading and error states
- Real-time price updates every 5 seconds
- Quick buy panel for instant purchases from discovery table

## Data Model

### Token Schema
```typescript
{
  id: string
  symbol: string
  name: string
  logoUrl: string | null
  price: number
  priceChange24h: number
  volume24h: number
  marketCap: number | null
  liquidity: number
  age: string
  netVolume: number
  trending: number
}
```

### Swap Schema
```typescript
{
  id: string
  fromTokenId: string
  toTokenId: string
  fromAmount: number
  toAmount: number
  timestamp: number
}
```

## API Endpoints

- `GET /api/tokens` - Fetch all available tokens (auto-updated with simulated price changes)
- `GET /api/tokens/:id` - Fetch specific token details
- `POST /api/swap` - Execute a token swap
- `POST /api/swap/quote` - Get a swap quote with rate and price impact
- `GET /api/swaps` - Get swap history
- `POST /api/wallet/connect` - Mock wallet connection

## Recent Changes

**2025-10-25**: Complete MVP implementation
- Created complete data schema for tokens and swaps
- Built all frontend components with exceptional attention to design
- Implemented Header with Lite/Pro mode toggle and theme switcher
- Created SwapInterface with token selection and percentage buttons
- Built TokenDiscoveryTable with filtering and sorting
- Added WalletConnectionModal for onboarding
- Implemented QuickBuyPanel for instant token purchases from discovery table
- Added ThemeProvider with dark/light mode support and localStorage persistence
- Configured design tokens and color system
- Set up routing structure with Wouter
- Implemented real-time price updates (every 5 seconds)
- Added backend API endpoints for tokens, swaps, quotes, and wallet connection
- Integrated frontend with backend using TanStack Query with auto-refetch
- Added beautiful loading states and error handling throughout
- Implemented complete swap and quick buy functionality
- All components follow design guidelines from design_guidelines.md

## User Preferences
- Clean, professional crypto exchange aesthetic
- Purple/blue color scheme inspired by kuru.io
- Information-dense but scannable layouts
- Smooth, delightful interactions
- Mobile-first responsive design

## Development Notes

### Running the Project
- `npm run dev` - Starts both Express backend and Vite frontend
- Access at http://localhost:5000
- Backend API at http://localhost:5000/api

### Code Organization
- `/shared/schema.ts` - Shared TypeScript types and Drizzle schemas
- `/client/src/components/` - Reusable React components
- `/client/src/pages/` - Page-level components
- `/server/routes.ts` - API route handlers
- `/server/storage.ts` - In-memory data storage

### Design Guidelines
- Followed design_guidelines.md religiously
- Used Inter for UI text, JetBrains Mono for numerical data
- Applied consistent spacing (p-4, p-6, gap-2, gap-4)
- Implemented hover-elevate and active-elevate-2 utilities
- Maintained proper color contrast for accessibility
- Used Shadcn components (Card, Button, Dialog, etc.)

## Next Steps
1. Implement backend API endpoints for tokens and swaps
2. Connect frontend to backend with real data fetching
3. Add loading and error states throughout
4. Test all user flows (swap, discovery, wallet connection)
5. Polish animations and micro-interactions
