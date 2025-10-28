# Taqueria Order Management Dashboard

A standalone dashboard application for monitoring and managing orders in the Taqueria system. Built to visually match the main Taqueria app with a dark theme, red-900 accents, Courier New typography, and concrete textures.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- PostCSS + Autoprefixer

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open http://localhost:3000 in your browser.

## Project Structure

- `pages/` – Next.js pages (routing)
- `components/` – Reusable UI and layout components
- `styles/` – Global styles (Tailwind-based)
- `types/` – TypeScript type definitions (orders, stats)
- `data/` – Mock data for orders
- `utils/` – Helper utilities for calculating stats and formatting
- `public/` – Static assets

## Design System Notes

- Dark theme: neutral-900/800 backgrounds with a concrete-wall texture
- Accents: red-900 for highlights and interactive elements
- Typography: Courier New font for headings, labels, and stamps
- Aesthetic: paper-like cards with inset borders and stamp-like badges
- Motion: hover lift (translateY), gentle scaling, and subtle rotations

## Mock Data

This project uses mock orders (`data/mockOrders.ts`) that include all fields required by the delivery workflow. You can adjust or extend this data as necessary for prototyping and UI development.

## Features

- Dashboard overview with stats and recent orders
- Orders management with search and status filtering
- Order details modal with full customer info, items list, and status timeline
- Print functionality with a print-optimized view
- Date range filtering with quick presets
- Loading states (skeletons) and error boundaries
- Smooth animations and transitions aligned with the Taqueria aesthetic

## Components

- OrderDetailsModal: modal with header, customer info, items, summary, timeline, notes, actions
- OrderTimeline: vertical status progression with icons, colors, and pulse for current status
- OrderItemsList: itemized table with subtotals and total
- PrintOrderView: print-only layout for receipts
- DateRangePicker: from/to inputs plus quick presets and clear
- LoadingSkeleton: card/table/stats/text variants with shimmer
- ErrorBoundary: class-based boundary with retry
- EmptyState: centered callout used in empty list/grid states
- Tooltip: reusable tooltip for hints

## Hooks

- useOrderManagement: manages orders, now tracks `statusHistory` and provides `getOrderById`
- usePrintOrder: simple printing lifecycle with `isPrinting` state

## Utilities

- orderFilters: adds `filterOrdersByDateRange`, `getQuickDateRange`, and extends `combineFilters`
- dateFormat: adds `formatDateRange`, `isToday`, `isYesterday`, `formatTimeOnly`, `formatDateOnly`

## Animations

- fade-in and slide-up entrance via `fadeInUp`
- shimmer effect for skeletons
- subtle pulse for active statuses
- hover lifts and scales inspired by the main Taqueria app

## Print Functionality

- Print from the Order Details modal using the Print button
- A clean, black-and-white receipt layout is rendered for print
- Non-essential UI is hidden; margins and page breaks are optimized

## Notes

- This is a frontend-only project. Backend integration and data fetching will be handled separately.
- The dashboard is designed as an independent application to keep concerns separated from the main Taqueria storefront.
