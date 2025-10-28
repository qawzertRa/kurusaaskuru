# Design Guidelines: Kuru.io DEX Clone

## Design Approach

**Selected Approach:** Design System (Material Design + Crypto Exchange Patterns)

**Rationale:** This is a utility-focused, information-dense trading application where efficiency, data clarity, and consistent UI patterns are paramount. Drawing inspiration from established crypto exchanges (Uniswap, Coinbase Pro, Binance) while maintaining modern Material Design principles for component consistency.

**Core Principles:**
- Data clarity over decoration
- Instant scannability of metrics
- Minimal cognitive load for trading decisions
- Professional, trustworthy aesthetic

---

## Typography System

**Font Stack:**
- Primary: Inter (Google Fonts) - for UI elements, labels, data
- Monospace: JetBrains Mono (Google Fonts) - for numerical values, prices, addresses

**Type Scale:**
- Hero/Display: text-4xl (36px), font-bold
- Section Headers: text-2xl (24px), font-semibold
- Card Titles: text-lg (18px), font-semibold
- Body Text: text-base (16px), font-normal
- Data Labels: text-sm (14px), font-medium
- Numerical Data: text-base (16px), font-mono, font-medium
- Small Labels/Meta: text-xs (12px), font-normal
- Micro Text: text-xs (12px), font-mono (for addresses, timestamps)

**Hierarchy Rules:**
- Token symbols: font-bold, slightly larger than adjacent text
- Price values: font-mono for alignment and readability
- Percentage changes: font-semibold with directional indicator
- Table headers: text-xs, font-semibold, uppercase tracking-wide

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20

**Grid Structure:**
- Max container width: max-w-7xl (1280px) for main content
- Swap interface (Lite): max-w-md (448px) centered
- Table views (Pro): Full width within max-w-7xl

**Component Spacing:**
- Card padding: p-6
- Section gaps: gap-8 between major sections
- Form element spacing: space-y-4
- Table cell padding: px-4 py-3
- Button padding: px-6 py-3 (large), px-4 py-2 (medium)

**Responsive Breakpoints:**
- Mobile: Base styles, single column
- Tablet: md: (768px) - Maintain single column for swap, begin showing table
- Desktop: lg: (1024px) - Full feature display, multi-column where appropriate

---

## Component Library

### Navigation Header
- Full-width sticky header with max-w-7xl container
- Logo: h-8 on left
- Mode toggle (Lite/Pro): Inline pill-style segmented control, center-aligned
- Wallet connection button: Right-aligned, px-6 py-2
- Header height: h-16
- Spacing: px-6 md:px-8

### Swap Interface (Lite Mode)
**Container:** 
- Centered card: max-w-md, rounded-2xl, p-6
- Shadow: shadow-lg
- Positioned in vertical center of viewport with mt-20

**Input Sections (You Pay / You Receive):**
- Each section: rounded-xl, p-4, mb-4
- Label: text-sm, mb-2
- Amount input: text-3xl, font-mono, w-full, no border styling
- Token selector button: Inline with amount, rounded-lg, px-4 py-2, flex items-center gap-2
- Token logo: w-6 h-6, rounded-full
- USD value display: text-sm, mt-1

**Quick Percentage Buttons:**
- Horizontal group: flex gap-2, mb-2
- Each button: px-3 py-1, text-xs, rounded-md

**Swap Button:**
- Full width: w-full
- Height: h-12
- Border radius: rounded-xl
- Text: text-base, font-semibold

### Token Discovery Table (Pro Mode)
**Container:**
- Full width with horizontal scroll on mobile: overflow-x-auto
- Table: min-w-full

**Filter Bar:**
- Positioned above table: flex items-center justify-between, mb-6
- Tab group (Trending/New): Inline buttons, px-4 py-2 each
- Time interval filters: Pill buttons (5m, 1h, 6h, 24h), px-3 py-1, rounded-full
- Quick buy toggle: Right-aligned switch component

**Table Structure:**
- Header row: text-xs, font-semibold, uppercase, tracking-wide, h-12
- Data rows: h-16, border-b (subtle divider)
- Hover state: Entire row becomes slightly elevated/highlighted
- Columns (desktop): Token | Age | Price | Change | Net Vol | Market Cap | Volume | Liquidity | Chart | Buy
- Columns (mobile): Token | Price | Change | Buy (others hidden)

**Token Cell:**
- Flex layout: items-center gap-3
- Token logo: w-10 h-10, rounded-full
- Symbol: font-bold, text-base
- Name: text-sm (below symbol if space allows)

**Numerical Cells:**
- Font: font-mono for alignment
- Positive changes: Prefix with "+" 
- Negative changes: Prefix with "-"
- Large numbers: Abbreviated (K, M, B)

**Chart Cell:**
- Mini sparkline: w-20 h-8
- Use inline SVG or canvas for micro-chart

**Buy Button:**
- Compact: px-4 py-1.5, rounded-lg, text-sm, font-medium

### Token Selector Modal
**Overlay:** Fixed, full viewport, backdrop blur
**Modal Container:**
- Centered: max-w-md, rounded-2xl, p-6
- Max height: max-h-[80vh], overflow-y-auto

**Search Input:**
- Full width: w-full, h-12, rounded-xl, px-4, mb-4
- Placeholder: "Search tokens..."

**Token List:**
- Each item: flex items-center justify-between, px-4 py-3, rounded-lg, hover state
- Token info: Logo (w-8 h-8) + Symbol (font-semibold) + Name (text-sm)
- Balance display (if applicable): text-sm, font-mono, right-aligned

### Quick Buy Panel (Pro Mode)
**Floating Card (when Quick Buy enabled):**
- Fixed position: right side or bottom on mobile
- Width: w-80 (desktop), full-width (mobile)
- Padding: p-6, rounded-2xl, shadow-2xl
- Similar structure to Lite swap interface but compact
- Token automatically selected based on table row click

### Wallet Connection Modal
**Welcome Screen:**
- Centered content: max-w-lg
- Logo: w-16 h-16, mx-auto, mb-6
- Heading: text-3xl, font-bold, mb-4, text-center
- Description: text-base, mb-8, text-center, max-w-md
- Primary button: w-full, h-12, mb-3
- Secondary link: text-sm, text-center, underline

---

## Icons & Assets

**Icon Library:** Heroicons (via CDN)
- Wallet icon: Wallet solid
- Swap arrows: ArrowsUpDown
- Search: MagnifyingGlass
- Close: XMark
- Sort indicators: ChevronUp/ChevronDown
- External links: ArrowTopRightOnSquare
- Settings: Cog6Tooth

**Token Logos:**
- All token images: Use img tags with src pointing to placeholder service
- Fallback for missing logos: Gradient circle with token symbol initial
- Size consistency: w-6 h-6 (small), w-8 h-8 (medium), w-10 h-10 (large)

**Charts:**
- Use lightweight charting library via CDN (Chart.js or similar)
- Sparklines: 2px stroke width, no axes/labels for mini view

---

## Data Display Patterns

**Percentage Changes:**
- Format: Always show + or - prefix
- Decimals: 2 decimal places
- Magnitude indicators: Include directional arrows or icons

**Large Numbers:**
- Abbreviation: $1.2M, $45.3K, $2.1B
- Alignment: Right-aligned in tables
- Font: font-mono for vertical alignment

**Prices:**
- Small values: Show leading zeros with subscript formatting (e.g., $0.0₃1234)
- Large values: Comma separators ($12,345.67)
- Consistent decimal places: 2-4 decimals depending on magnitude

**Time/Age Display:**
- Format: "5m", "2h", "14d", "248d"
- Position: Small text adjacent to token info

---

## Responsive Behavior

**Mobile (< 768px):**
- Swap interface: Full width with px-4 margins
- Navigation: Stacked or hamburger menu
- Tables: Horizontal scroll with minimum visible columns
- Modal: Full screen with slight top margin

**Tablet (768px - 1024px):**
- Swap interface: Remains centered card
- Tables: Show 6-8 columns, rest hidden
- Side-by-side layouts remain stacked

**Desktop (> 1024px):**
- Full feature display
- Tables show all columns
- Quick buy can be persistent sidebar

---

## Images

**No hero images required** - This is a functional trading application focused on data and tools.

**Logo/Branding:**
- Primary logo in header: SVG format, h-8
- Favicon: Token symbol or abstract mark

**Token Images:**
- Sourced from external API or CDN
- Circular cropping for all token logos
- Consistent sizing across all contexts