# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Google OAuth (pending)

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
