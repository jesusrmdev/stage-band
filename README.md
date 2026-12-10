# StageBand

> **Beta** — This project is in active development. Members of Ronald Timmers Band are testing it in real use. [Report a bug](https://github.com/jesusrmdev/stage-band/issues/new?labels=bug,beta-feedback&template=bug_report.yml).

SaaS platform for bands to manage rehearsals, gigs, setlists, repertoire, members, and external tools.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma 7 + `@prisma/adapter-pg` (`pg` Pool) |
| Auth | Email/password (JWT, HS256, 7d) |
| Deploy | Vercel |

## Database & TLS (Supabase)

- Connection path (runtime): `backend/src/utils/prisma.ts` → Prisma Client → `PrismaPg` adapter → `pg.Pool` → Supabase PostgreSQL.
- `DIRECT_URL` is used by runtime Prisma client and by Prisma migrations (`backend/prisma.config.ts`).
- TLS is strict and explicit (no global TLS bypass): `pg.Pool` is configured with `ssl: { ca, rejectUnauthorized: true }`.
- `SUPABASE_DB_CA_CERT` (PEM) is required; the backend fails fast if missing. PEM newlines can be provided as `\n`.
- Do not disable TLS verification (`NODE_TLS_REJECT_UNAUTHORIZED=0` / `rejectUnauthorized:false` are not used).

### Local setup (backend)

1. `cd backend && npm install`
2. Copy `backend/.env.example` to `backend/.env` and set real values (never commit `.env`).
3. Set `DIRECT_URL`, `SUPABASE_DB_CA_CERT`, `JWT_SECRET`, `CORS_ORIGIN` (and `PORT` if needed).
4. `npm run dev` (or `npm run build && npm start`).

### Environment variables (backend)

| Variable | Required | Purpose |
|---|---|---|
| `DIRECT_URL` | Yes | PostgreSQL connection string used by Prisma runtime and migrations |
| `DATABASE_URL` | Optional (kept for config compatibility) | Supabase pooler/pgbouncer string (not used by current runtime code) |
| `SUPABASE_DB_CA_CERT` | Yes | Supabase Postgres root CA certificate (PEM) for strict TLS validation |
| `JWT_SECRET` | Yes | Secret used to sign/verify JWT auth tokens |
| `CORS_ORIGIN` | Yes (recommended) | Allowed origin(s), comma-separated |
| `PORT` | No | API port (default `3001`) |

Frontend: `VITE_API_URL` (optional) sets the API base URL; defaults to `http://localhost:3001/api` (`frontend/src/services/config.ts`).

## Project Vision

**StageBand** is a multi-band SaaS platform. Any band can create a workspace to centralize all their activity. Each workspace is fully isolated.

### First implementation

Ronald Timmers Band will be the first real band using the platform during development.

### Flow

1. User creates an account
2. User logs in
3. User creates or joins one or more bands
4. Band owner invites existing users by email
5. Invitations are accepted on login/register

### Roles

| Role | Permissions |
|------|------------|
| OWNER | Invite members, delete band, transfer ownership |
| MEMBER | Full CRUD: rehearsals, gigs, songs, setlists, tools |

## Architecture

```
main (stable, deployable)
  └── develop (integration)
       └── feature/* (per feature)
            └── Pull Request → Merge Commit → develop
```

- Merge commits only (no squash)
- Conventional Commits
- No direct pushes to `main`

## Status

✅ Sprint 1 — Project setup (frontend + backend)
✅ Sprint 2 — Email/password authentication
✅ Sprint 3 — Dashboard layout + Band CRUD
✅ Sprint 4 — Rehearsal CRUD
✅ Sprint 5 — Gig CRUD
✅ Sprint 6 — Songs, Members, Setlists (drag-and-drop), Tools + Invitations
✅ Sprint 7 — Mobile responsiveness + Vercel deployment
✅ Sprint 8 — Settings page (band edit, delete, transfer ownership, leave band, user profile)
✅ Security/ops (branch): strict Supabase TLS validation (explicit CA, no TLS bypass), JWT secret/payload validation hardening, Supabase connectivity incident recovered (paused project resumed)

> Note: independent provenance verification of the Supabase root CA against the Dashboard-downloaded certificate is pending. TLS validation is technically enforced in code.

### Latest Release — [v0.4.2](https://github.com/jesusrmdev/stage-band/releases/tag/v0.4.2)

### Production

| Service | URL |
|---------|-----|
| Frontend | https://stageband-frontend.vercel.app |
| Backend  | https://stageband-backend.vercel.app |

Test users: create via the registration page

## Beta Testing

StageBand is currently in **beta** with Ronald Timmers Band. If you find a bug or have feedback:

1. Check [open issues](https://github.com/jesusrmdev/stage-band/issues)
2. [Create a new bug report](https://github.com/jesusrmdev/stage-band/issues/new?labels=bug,beta-feedback&template=bug_report.yml)
3. Or [suggest a feature](https://github.com/jesusrmdev/stage-band/issues/new?labels=enhancement&template=feature_request.yml)

### Known limitations

- Password recovery not yet available
- Invitation emails not yet sent (share invite links manually)
- No rate limiting on login
- No email verification
- Supabase root CA provenance not yet independently verified against Dashboard-downloaded cert (pending)

### Release

| Version | Date | Notes |
|---------|------|-------|
| [v0.4.2](https://github.com/jesusrmdev/stage-band/releases/tag/v0.4.2) | 2026-07-10 | Beta release — cascade delete fix |
| [v0.3.8](https://github.com/jesusrmdev/stage-band/releases/tag/v0.3.8) | 2026-07-08 | Settings page, PWA, OG image |

Next: Password recovery, invitation emails (Nodemailer), Google OAuth
