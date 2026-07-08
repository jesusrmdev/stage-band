# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Google OAuth (pending)
- Password recovery (pending)
- Settings page (pending)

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
