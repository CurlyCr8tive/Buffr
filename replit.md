# Buffr - ADHD-Friendly Budgeting App

## Overview
Buffr is a mobile-first budgeting app designed to help people with ADHD manage their finances. It features gentle reminders, gamification elements (Dathy mascot, Victory Vault, streaks), and an empathetic approach to money management.

## Project Architecture
- **Frontend**: React 18 + TypeScript + Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js + TypeScript (serves API routes and static files)
- **Routing**: wouter (lightweight client-side router)
- **State**: React Query for server state, useState for local UI state
- **Database**: PostgreSQL via Drizzle ORM (schema in shared/schema.ts)
- **Styling**: Tailwind CSS with custom purple theme (#ac46ff primary)

## Structure
```
client/
  src/
    components/
      BottomNav.tsx       - Shared bottom navigation (Home, Bills, Learn, Settings)
      ui/                 - shadcn/ui components
    pages/
      HomeScreen.tsx      - Main dashboard (Safe-to-Spend, Buffer Amount, Bill Radar)
      BillsScreen.tsx     - Upcoming bills list with add/mark as paid
      DailyTab.tsx        - Daily check-in (forecast, mood, streaks, observations)
      LearnTab.tsx        - Educational articles about ADHD and finances
      SettingsScreen.tsx  - Buffer amount slider, reminder intensity, accounts
      ProfilePage.tsx     - Your Space (Dathy Den, Style Lab, wins, account)
      not-found.tsx       - 404 page
    App.tsx               - Router setup
    main.tsx              - Entry point
    index.css             - Tailwind + custom CSS variables
server/
  index.ts                - Express server setup
  routes.ts               - API routes
  storage.ts              - Data storage interface
  vite.ts                 - Vite dev server middleware
shared/
  schema.ts               - Drizzle ORM schema (users table)
```

## Routes
- `/` - Home Screen
- `/bills` - Bills Screen
- `/daily` - Daily Tab (check-in, streaks, observations)
- `/learn` - Learn Tab (educational articles)
- `/settings` - Settings & Buffer
- `/profile` - Your Space / Profile

## Recent Changes
- 2026-02-07: Migrated from Figma design, built all 6 screens with full navigation
- Design follows Figma wireframes (Buffr Mid-Fi Wireframes)

## Color Scheme
- Primary Purple: #ac46ff
- Dark Purple BG: #2d0a4e, #1a0533
- Light Purple: #e9d4ff, #f3e8ff
- Green (positive): #22c55e
- Orange (alerts): #f97316
- Red (Netflix brand): #fb2c36
