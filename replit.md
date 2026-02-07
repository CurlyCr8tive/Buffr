# Buffr - ADHD-Friendly Budgeting App

## Overview
Buffr is a mobile-first budgeting app designed to help people with ADHD manage their finances. It features gentle reminders, gamification elements (Dathy mascot, Victory Vault, streaks), and an empathetic approach to money management. All data is stored locally using IndexedDB for a privacy-first, no-backend experience.

## Project Architecture
- **Frontend**: React 18 + TypeScript + Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js + TypeScript (serves static files, not used for data)
- **Routing**: wouter (lightweight client-side router)
- **State**: React Context (AppDataProvider) + IndexedDB for persistence
- **Storage**: IndexedDB via `idb` package (local-first, no backend needed)
- **Styling**: Tailwind CSS with custom purple theme (#6B46C1 primary)

## Data Layer
- **IndexedDB**: `buffr-db` with stores for `bills` and `settings`
- **AppDataContext**: Provides bills CRUD, settings management, Safe-to-Spend calculation
- **Safe-to-Spend**: Account Balance - Upcoming Bills (30 days) - Buffer Amount
- **Seed Data**: Default bills (Rent, Utilities, Credit Card, Netflix) and settings on first load

## Structure
```
client/
  src/
    lib/
      db.ts               - IndexedDB wrapper (Bill/Settings types, CRUD, calculations)
      AppDataContext.tsx   - React Context provider with useAppData hook
      queryClient.ts      - React Query client (retained from template)
    components/
      BottomNav.tsx        - Shared bottom navigation (Home, Bills, Learn, Settings)
      ui/                  - shadcn/ui components (dialog, button, input, slider, etc.)
    pages/
      HomeScreen.tsx       - Dashboard (Safe-to-Spend, Buffer, Bill Radar) - purple gradient bg
      BillsScreen.tsx      - Bills list with Add/Edit/Delete modals, Mark as Paid
      DailyTab.tsx         - Daily check-in (forecast, mood, Critical 48h, Victory Vault)
      LearnTab.tsx         - Educational articles with Daily/Learn sub-tabs
      SettingsScreen.tsx   - Buffer slider, account balance editing, reminder toggle
      ProfilePage.tsx      - Your Space (Dathy Den, Style Lab, Safety Controls, Wins)
      not-found.tsx        - 404 page
    App.tsx                - Router + AppDataProvider wrapper
    main.tsx               - Entry point
    index.css              - Tailwind + custom CSS variables
server/
  index.ts                 - Express server setup
  routes.ts                - API routes (minimal)
  storage.ts               - Storage interface (not used for app data)
  vite.ts                  - Vite dev server middleware
shared/
  schema.ts                - Drizzle ORM schema (retained from template)
```

## Routes
- `/` - Home Screen (purple gradient dashboard)
- `/bills` - Bills Screen (CRUD operations)
- `/daily` - Daily Tab (check-in, streaks, observations)
- `/learn` - Learn Tab (educational articles)
- `/settings` - Settings & Buffer (slider, balances)
- `/profile` - Your Space / Profile (accessed via avatar)

## Key Features
- **IndexedDB Persistence**: All bills and settings survive page refresh
- **Add/Edit/Delete Bills**: Full CRUD via modal dialogs
- **Mark as Paid**: Updates bill status and recalculates Safe-to-Spend
- **Buffer Slider**: $0-$1000 in $50 steps, persisted to IndexedDB
- **Account Balance Editing**: Tap to edit card/account balances
- **Safe-to-Spend**: Auto-calculated from balance, upcoming bills, buffer
- **Critical 48 Hours**: Shows bills due within 2 days
- **Bill Radar**: Shows upcoming unpaid bills on home screen

## Recent Changes
- 2026-02-07: Added IndexedDB storage layer with idb package
- 2026-02-07: Created AppDataProvider context for reactive data management
- 2026-02-07: Implemented full bill CRUD with add/edit/delete modals
- 2026-02-07: Added Safe-to-Spend auto-calculation
- 2026-02-07: Made buffer slider and account balances editable and persistent
- 2026-02-07: Added swipeable bill cards (swipe left to reveal Mark as Paid)
- 2026-02-07: Made Bill Radar cards clickable with detail/edit/delete dialog
- 2026-02-07: Added Safe-to-Spend breakdown dialog (tap card to view logic)
- 2026-02-07: Changed home background to diagonal green-white-pink gradient
- 2026-02-07: Updated default account balance to $2,240, bills adjusted for $300 Safe-to-Spend
- 2026-02-07: Updated all screens to use live data from context
- 2026-02-07: Redesigned Settings page with gradient background matching Home, alternating white/purple cards
- 2026-02-07: Added Income & Pay Schedule section (monthly income, pay frequency, next payday)
- 2026-02-07: Added Notifications section (reminder style, bill due alerts with days-before setting)
- 2026-02-07: Added Your Progress stats (streak, on-time, bills paid) and Reset App Data option
- 2026-02-07: Extended AppSettings with monthlyIncome, payFrequency, nextPayDate, notifyBefore fields

## Color Scheme
- Primary Purple: #6B46C1 (#8b5cf6, #7c3aed variants)
- Primary Green: #10B981 (success/positive)
- Warning Amber: #F59E0B (ADHD-friendly, no red for errors)
- Dark Purple BG: #2d0a4e, #1a0533
- Light Purple: #e9d4ff, #f3e8ff
- Background Gradient: #667eea to #764ba2
