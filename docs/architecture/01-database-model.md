# Database Model — StageBand

## Entity-Relationship Diagram

```
┌───────────┐     ┌──────────────┐     ┌───────────┐
│   User    │──────│   Member     │──────│   Band    │
└───────────┘     └──────────────┘     └─────┬─────┘
                       │                     │
                       │               ┌─────┴──────────────────┐
                       │               │                        │
                       │          ┌──────────┐           ┌──────────┐
                       │          │Rehearsal │           │   Gig    │
                       │          └──────────┘           └────┬─────┘
                       │                                      │
                       │                               ┌──────┴──────┐
                       │                               │  Setlist    │
                       │                               └──────┬──────┘
                       │                                      │
                       │                               ┌──────┴──────┐
                       │                               │    Song     │
                       │                               └─────────────┘
                       │
                  ┌────────────┐
                  │ Invitation │
                  └────────────┘
                  ┌──────────┐
                  │  Tool    │
                  └──────────┘
```

## Tables

### User
| Field      | Type         | Constraints        |
|-----------|-------------|--------------------|
| id         | UUID        | PK                 |
| email      | String      | @unique            |
| name       | String      | required           |
| password   | String?     | nullable (OAuth)   |
| googleId   | String?     | @unique, nullable  |
| avatar     | String?     | nullable           |
| createdAt  | DateTime    | auto               |
| updatedAt  | DateTime    | auto               |

### Band
| Field      | Type         | Constraints        |
|-----------|-------------|--------------------|
| id         | UUID        | PK                 |
| name       | String      | required           |
| slug       | String      | @unique            |
| description| String?     | nullable           |
| image      | String?     | nullable           |
| createdAt  | DateTime    | auto               |
| updatedAt  | DateTime    | auto               |

### Member
| Field      | Type         | Constraints                    |
|-----------|-------------|--------------------------------|
| id         | UUID        | PK                             |
| userId     | UUID        | FK → User                      |
| bandId     | UUID        | FK → Band                      |
| role       | Enum        | OWNER \| MEMBER                |
| instrument | String?     | nullable                       |
| createdAt  | DateTime    | auto                           |

**Unique:** (userId, bandId)

### Invitation
| Field      | Type         | Constraints                    |
|-----------|-------------|--------------------------------|
| id         | UUID        | PK                             |
| bandId     | UUID        | FK → Band                      |
| email      | String      | required                       |
| role       | Enum        | MEMBER                         |
| token      | String      | @unique                        |
| status     | Enum        | PENDING \| ACCEPTED \| EXPIRED |
| invitedById| UUID        | FK → User                      |
| expiresAt  | DateTime    | required                       |
| createdAt  | DateTime    | auto                           |
| updatedAt  | DateTime    | auto                           |

### Rehearsal
| Field      | Type         | Constraints        |
|-----------|-------------|--------------------|
| id         | UUID        | PK                 |
| bandId     | UUID        | FK → Band          |
| title      | String?     | nullable           |
| date       | DateTime    | required           |
| location   | String?     | nullable           |
| notes      | String?     | nullable           |
| createdAt  | DateTime    | auto               |
| updatedAt  | DateTime    | auto               |

### Gig
| Field      | Type         | Constraints        |
|-----------|-------------|--------------------|
| id         | UUID        | PK                 |
| bandId     | UUID        | FK → Band          |
| title      | String      | required           |
| date       | DateTime    | required           |
| venue      | String?     | nullable           |
| location   | String?     | nullable           |
| notes      | String?     | nullable           |
| createdAt  | DateTime    | auto               |
| updatedAt  | DateTime    | auto               |

### Song
| Field             | Type         | Constraints        |
|------------------|-------------|--------------------|
| id                | UUID        | PK                 |
| bandId            | UUID        | FK → Band          |
| title             | String      | required           |
| artist            | String?     | nullable           |
| key               | String?     | nullable           |
| duration          | Int?        | nullable (seconds) |
| lyrics            | String?     | nullable           |
| linkUltimateGuitar| String?     | nullable           |
| linkSongsterr     | String?     | nullable           |
| notes             | String?     | nullable           |
| createdAt         | DateTime    | auto               |
| updatedAt         | DateTime    | auto               |

### Setlist
| Field      | Type         | Constraints                     |
|-----------|-------------|---------------------------------|
| id         | UUID        | PK                              |
| gigId      | UUID        | FK → Gig                        |
| songId     | UUID        | FK → Song                       |
| position   | Int         | required                        |
| notes      | String?     | nullable                        |
| createdAt  | DateTime    | auto                            |

**Unique:** (gigId, songId)
**Unique:** (gigId, position)

### Tool
| Field      | Type         | Constraints        |
|-----------|-------------|--------------------|
| id         | UUID        | PK                 |
| bandId     | UUID        | FK → Band          |
| name       | String      | required           |
| url        | String?     | nullable           |
| icon       | String?     | nullable           |
| category   | String?     | nullable           |
| position   | Int?        | nullable           |
| createdAt  | DateTime    | auto               |
| updatedAt  | DateTime    | auto               |

## Permissions

| Action                     | OWNER | MEMBER |
|---------------------------|-------|--------|
| View band dashboard       | ✓     | ✓      |
| CRUD rehearsals           | ✓     | ✓      |
| CRUD gigs                 | ✓     | ✓      |
| CRUD songs                | ✓     | ✓      |
| CRUD setlists             | ✓     | ✓      |
| CRUD tools                | ✓     | ✓      |
| View members              | ✓     | ✓      |
| Invite members            | ✓     | ✗      |
| Remove members            | ✓     | ✗      |
| Transfer ownership        | ✓     | ✗      |
| Delete band               | ✓     | ✗      |
