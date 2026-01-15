# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**IPO Pulse India** is a React-based IPO discovery and analysis platform for the Indian market. Built with Vite, TypeScript, and Tailwind CSS, it provides real-time IPO tracking, GMP (Grey Market Premium) monitoring, subscription data, and AI-powered analysis using Google's Gemini API.

## Development Commands

### Running the Application
```bash
npm run dev         # Start development server on http://localhost:3000
npm run build       # Build for production
npm run preview     # Preview production build
```

### Environment Setup
- Create `.env.local` file in project root
- Add `GEMINI_API_KEY=your_api_key_here` for AI chat functionality
- The Vite config exposes this as `process.env.API_KEY` and `process.env.GEMINI_API_KEY`

## Architecture

### Application Structure

**Entry Point**: `index.tsx` → `App.tsx`
- Uses `HashRouter` for client-side routing (no backend server)
- Layout: Fixed sidebar (desktop), collapsible drawer (mobile) + top navigation bar + main content area
- Global AI chat widget overlays all pages

### Routing Structure
```
/ (Dashboard)           - Market overview, stats, trending IPOs
/ipos                   - IPO list with filters
/ipo/:id                - Detailed IPO analysis
/compare                - Compare multiple IPOs side-by-side
/gmp                    - GMP tracker
/gmp/:id                - GMP detail for specific IPO
/portfolio              - User's IPO portfolio
/news                   - IPO-related news feed
```

### Data Flow

1. **Mock Data Source**: All IPO data lives in `constants.ts` as `MOCK_IPOS`, `MOCK_NEWS`, `MOCK_PORTFOLIO`
2. **Type Definitions**: Comprehensive types in `types.ts` including `IPOData`, `IPOStatus`, `ChatMessage`, etc.
3. **No State Management Library**: Uses React component state and props only
4. **AI Integration**: `services/geminiService.ts` handles Gemini API calls with system instruction context

### Component Architecture

**Page Components** (`components/` directory):
- `Dashboard.tsx` - Market pulse overview with stats cards and charts
- `IPOList.tsx` - Filterable list of IPOs with status badges
- `IPODetail.tsx` - Comprehensive single IPO view (uses route param `:id`)
- `CompareIPOs.tsx` - Side-by-side IPO comparison
- `GMPTracker.tsx` - GMP monitoring dashboard
- `GMPDetail.tsx` - Detailed GMP trends for specific IPO
- `Portfolio.tsx` - User's IPO holdings tracker
- `News.tsx` - IPO news aggregation
- `Sidebar.tsx` - Navigation sidebar
- `AIChat.tsx` - Floating AI assistant widget (global)

**Shared Patterns**:
- All components use TypeScript with React.FC type
- Recharts library for all data visualizations (AreaChart, LineChart, BarChart)
- lucide-react for icons
- Tailwind CSS with custom s45 color palette (defined in `index.html` tailwind config)

### Styling System

**Tailwind Configuration** (inline in `index.html`):
- Custom color palette: `s45-dark`, `s45-navy`, `s45-teal`, `s45-accent`, `s45-red`, `s45-gold`, `s45-offwhite`, `s45-border`, `s45-link`
- Fonts: Inter (sans), Playfair Display (serif)
- Uses CDN Tailwind (not build-time)

**Design System**:
- Light theme with white cards on `#F9F9F9` background
- Rounded corners: `rounded-2xl` for cards, `rounded-xl` for inputs
- Subtle shadows and borders for depth
- Hover states with transitions
- Responsive: mobile-first, breakpoints at `md:`, `lg:`

### AI Chat Implementation

**Service**: `services/geminiService.ts`
- Model: `gemini-3-flash-preview`
- System instruction includes IPO data context from `MOCK_IPOS`
- Conversation history maintained client-side
- Error handling returns user-friendly messages

**Component**: `AIChat.tsx`
- Fixed position floating widget (bottom-right)
- Expandable chat interface
- Maintains message history with user/model roles
- Markdown rendering for bot responses
- Loading states during API calls

## Key Implementation Details

### IPO Data Model
The `IPOData` interface (types.ts:114) is comprehensive and includes:
- Basic info (price band, issue size, lot size, face value)
- Dates (open, close, allotment, listing)
- Market data (GMP, listing price, trends over time)
- Financial details (revenue, P/E, ROE, EPS)
- Subscription data (QIB, NII, Retail breakdown)
- Reservation categories (shareholder quota, net offer)
- Analysis (strengths, risks, verdict)
- Promoter holdings, objectives, anchor details, FAQs, documents

### Environment Variables
Vite config (vite.config.ts:14-15) defines both:
- `process.env.API_KEY`
- `process.env.GEMINI_API_KEY`

Both point to the same `GEMINI_API_KEY` from `.env.local`

### Path Aliases
`@/` resolves to project root (configured in both vite.config.ts and tsconfig.json)

### Import Maps
Uses browser-native import maps (index.html:53-67) for ESM dependencies via esm.sh CDN

## Working with This Codebase

### Adding New IPOs
Edit `constants.ts` → `MOCK_IPOS` array with complete `IPOData` object

### Adding New Routes
1. Add route in `App.tsx` `<Routes>` block
2. Create component in `components/` directory
3. Add navigation link in `Sidebar.tsx`

### Modifying AI Behavior
Edit `SYSTEM_INSTRUCTION` in `services/geminiService.ts`

### Extending IPO Data Model
1. Update `types.ts` interfaces
2. Update `constants.ts` mock data
3. Update consuming components

### Styling Guidelines
- Use existing s45 color palette
- Follow responsive patterns from existing components
- Use lucide-react icons consistently
- Cards should have `bg-white rounded-2xl border border-s45-border`
