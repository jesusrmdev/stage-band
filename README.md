# StageBand

SaaS platform for bands to manage rehearsals, gigs, setlists, repertoire, members, and external tools.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Auth | Email/password + Google OAuth |
| Deploy | Vercel |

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

### Latest Release — [v0.3.8](https://github.com/jesusrmdev/StageBand/releases/tag/v0.3.8)

### Production

| Service | URL |
|---------|-----|
| Frontend | https://stageband-frontend.vercel.app |
| Backend  | https://stageband-backend.vercel.app |

Test users: `test@stageband.com` / `test123` — `test2@stageband.com` / `test123`

Next: Password recovery, invitation emails (Nodemailer), Google OAuth
