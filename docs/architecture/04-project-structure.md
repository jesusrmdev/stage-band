# Project Structure — StageBand

```
stageband/
├── frontend/          # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   │   ├── ui/          # Atoms (Button, Input, Card, Modal)
│   │   │   └── band/        # Band-specific components
│   │   ├── pages/        # One file per page
│   │   │   ├── auth/        # Login, Register
│   │   │   ├── bands/       # BandSelector, CreateBand
│   │   │   ├── dashboard/   # Dashboard
│   │   │   ├── rehearsals/  # RehearsalsList, RehearsalForm
│   │   │   ├── gigs/        # GigsList, GigForm, GigSetlist
│   │   │   ├── songs/       # SongsList, SongForm
│   │   │   ├── members/     # MembersList
│   │   │   ├── tools/       # ToolsList, ToolForm
│   │   │   └── settings/    # BandSettings
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API client functions
│   │   ├── stores/       # State management (Zustand)
│   │   ├── types/        # TypeScript types/interfaces
│   │   ├── utils/        # Helpers
│   │   ├── layouts/      # AuthLayout, AppLayout
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── backend/           # Express + Prisma
│   ├── src/
│   │   ├── routes/       # Express routers
│   │   ├── controllers/  # Request handlers
│   │   ├── services/     # Business logic
│   │   ├── middleware/   # Auth guards, error handler, validation
│   │   ├── utils/        # Helpers (Prisma/DB client, JWT)
│   │   ├── types/        # Shared types
│   │   └── index.ts      # Entry point
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed.ts
│   ├── tsconfig.json
│   └── package.json
│
├── docs/              # Project documentation
│   └── architecture/
│       ├── 01-database-model.md
│       ├── 02-use-cases.md
│       └── 03-wireframes.md
│
├── README.md
├── CHANGELOG.md
├── AGENTS.md
└── .gitignore
```

## Key Conventions

- `/frontend` and `/backend` are independent Node projects with their own `package.json`
- Shared types are duplicated in each side (no shared package to keep simple)
- Pages follow the same name as the route segment
- Components are either generic (`ui/`) or domain-specific (`band/`, `rehearsals/`, etc.)
- Services in frontend = API calls; Services in backend = business logic

## Database connection & TLS

- Runtime: `backend/src/utils/prisma.ts` creates `pg.Pool` with `DIRECT_URL` and explicit `ssl: { ca, rejectUnauthorized: true }`, wraps it with `PrismaPg`, then exports `PrismaClient`.
- `SUPABASE_DB_CA_CERT` (PEM) is required; the process fails fast if missing. PEM `\n` escapes are normalized.
- TLS verification is never disabled (no `NODE_TLS_REJECT_UNAUTHORIZED=0`, no `rejectUnauthorized:false`).
- Migrations use `DIRECT_URL` via `backend/prisma.config.ts`.
