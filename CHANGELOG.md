# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Google OAuth (pending)
- Password recovery (pending)

## [0.4.2] — 2026-07-10 (Beta)

### Fixed

- Band deletion failing with "Request failed" due to missing `onDelete: Cascade` on all Band relations (members, rehearsals, gigs, songs, setlists, tools, invitations)

## [0.4.1] — 2026-07-10

### Changed

- Backend Node.js engine updated from 20.x to 24.x for Vercel compatibility

## [0.4.0] — 2026-07-10

### Added

- Password change from Settings → Profile (current password + new password)
- `PUT /auth/password` endpoint (authMiddleware protected)

## [0.3.8] — 2026-07-08

### Added

- Settings page with three tabs: Band (edit name/desc), Profile (edit name), Danger Zone (transfer ownership, leave band, delete band with name confirmation)
- OG image (1200x630, dark bg, centered logo) + social meta tags in `index.html`
- PWA manifest + icons (192, 512, apple-touch-icon) for mobile install
- Custom GigSelector component replacing native `<select>` (dark theme, click-outside-to-close)
- Touch sensor for mobile drag-and-drop (150ms delay, 5px tolerance, drag handle touch-action: none, larger handle)

### Changed

- Logo sizing across auth (`w-80 sm:w-96`), band selector (`w-64 sm:w-80`), and sidebar (`w-16`)
- Sidebar layout: vertical centered with band name below logo (no truncate)
- `GigSetlist.tsx` gig filter: native select replaced with custom GigSelector

### Fixed

- Page reload crash: stale closure `bands` variable replaced with `useBandStore.getState().bands.find()`
- Sidebar band name hidden by `truncate` class

## [0.3.4] — 2026-07-08

### Fixed

- Sidebar logo repositioned inside scrollable area to avoid disappearing on overflow

## [0.3.0] — 2026-07-08

### Changed

- Sidebar logo size reduced from `w-32` to `w-24`

## [0.2.0] — 2026-07-08

### Changed

- Login/Register logo size responsiveness: `w-3/4` → `w-80 sm:w-96`
- BandSelector logo: `w-3/5` → `w-64 sm:w-80`
- Sidebar logo: `w-20` → `w-24`

## [0.1.2] — 2026-07-07

### Fixed

- Vercel 404 on `/dashboard/settings` directly accessed (catch-all fallback)

## [0.1.1] — 2026-07-07

### Added

- Settings page initial path `/dashboard/settings` with placeholder content
- Sidebar "Settings" link

## [0.1.0] — 2026-07-07

### Added

- Dashboard layout with sidebar navigation
- Band CRUD (create, list, select active band)
- Rehearsal CRUD (create, list upcoming/past, edit, delete)
- Gig CRUD (same structure as rehearsals)
- Song CRUD (create, list, search by title/artist, edit, delete; key selector, duration, YouTube/Spotify/Ultimate Guitar/Songsterr links)
- Member management (list, invite by email, remove; OWNER-only controls)
- Invitation system (accept/reject pending invitations)
- Setlist management (add/remove/reorder songs per gig; auto-positioning)
- Drag-and-drop setlist reorder (@dnd-kit with optimistic UI)
- Tool management (CRUD with grid of icon cards, emoji picker, URL, category)
- Mobile responsiveness (hamburger sidebar overlay, responsive auth pages)
- Vercel deployment (two separate projects: frontend + backend)
- Express app extraction for serverless compatibility (app.ts / api/index.js)
- Centralized API URL via VITE_API_URL environment variable

### Changed

- UI redesigned to dark theme (#0f0f0f bg, #f5963a orange accent)
- Store updates: rehearsal/gig stores sync both list and upcoming on single call
- Auth stores and services use centralized config.ts for API URL

### Fixed

- Zustand store hydration with localStorage
- Prisma 7 adapter compatibility with Supabase pooler (Supavisor)
- CORS configuration for multi-origin (local + production)
- @dnd-kit DragEndEvent type import
- Prisma generate included in build script for Vercel
- TypeScript 6 incompatibility with @vercel/node (api/index.js uses JS)

## [1.1.0] — 2026-07-06

### Added

- Email/password authentication (register, login, me)
- JWT token-based session management
- Auth middleware for protected routes
- Login and Register pages (dark theme)
- Zustand auth store with localStorage persistence
- ProtectedRoute component
- PrismaClient with Supavisor connection pooler adapter
- Database migration (9 tables in Supabase)

## [1.0.0] — 2026-07-06

### Added

- Frontend: Vite + React + TypeScript + Tailwind CSS v4 + React Router
- Backend: Express + TypeScript + Prisma (9 models)
- Database schema: User, Band, Member, Invitation, Rehearsal, Gig, Song, Setlist, Tool
- Architecture documentation: database model, use cases, wireframes, project structure
- Folder structure for frontend and backend
