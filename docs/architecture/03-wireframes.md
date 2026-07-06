# Wireframes — StageBand

## Design Principles

- Minimalist: clean, plenty of whitespace, no clutter
- Intuitive: predictable navigation, clear labels, few clicks to reach content
- Music-friendly: dark background option, accent colors inspired by stage lighting, typography that feels musical

## Navigation Flow

```
[Auth] → [Band Selector] → [Dashboard] → [Section: Rehearsals | Gigs | Repertoire | Members | Tools | Settings]
```

## Pages

### 1. Login
- Centered card on dark gradient background
- Email input, password input, "Sign in" button
- Divider with "or continue with"
- Google OAuth button
- Link: "Create account"

### 2. Register
- Same layout as Login
- Name, email, password, confirm password
- Google OAuth button
- Link: "Already have an account?"

### 3. Band Selector
- Grid of band cards (name + member count)
- Large "+" card to create a new band
- Clean, no sidebar yet

### 4. Create Band
- Modal or page: name, optional description
- "Create" button → creates band, becomes OWNER, enters dashboard

### 5. Dashboard
- Sidebar (desktop) / bottom nav (mobile) with icons
- Main area: upcoming rehearsals card, upcoming gigs card, quick stats
- Welcome message if first time

### 6. Rehearsals List
- Top bar: "Rehearsals" title + "Add" button
- Toggle: Upcoming / Past
- List items: date, title, location (if any)
- Click → edit

### 7. Rehearsal Form
- Modal or page: title, date/time, location, notes
- Save / Cancel

### 8. Gigs List
- Same structure as Rehearsals
- Toggle: Upcoming / Past
- List items: date, venue, title

### 9. Gig Form
- Title, date/time, venue, location, notes
- Save / Cancel

### 10. Gig Detail / Setlist
- Gig info at top
- Setlist below: numbered list of songs
- Drag handle to reorder
- "+" to add song from repertoire
- Trash icon to remove
- Each song row: position, title, artist (optional)

### 11. Repertoire (Songs List)
- Search bar at top
- List: title, artist, key
- Click → edit
- "+" to add

### 12. Song Form
- Title, artist, key, duration, links (Ultimate Guitar, Songsterr), notes
- Save / Cancel

### 13. Members List
- List: avatar, name, role badge (OWNER / MEMBER)
- OWNER sees "Invite" button
- Each member row: options menu (remove — OWNER only)

### 14. Invite Modal
- Email input
- Role selector (MEMBER)
- "Send invitation" button

### 15. Tools
- Grid of icon cards
- Each card: icon + name
- Click → opens external URL in new tab
- OWNER/MEMBER: "+" to add, edit/delete on hover

### 16. Settings
- Band name, description, image
- Danger zone (red box):
  - Transfer ownership (OWNER only)
  - Delete band (OWNER only)

## Responsive Behavior

| Breakpoint | Navigation |
|------------|-----------|
| ≥ 768px | Sidebar (fixed, 240px) + main content |
| < 768px | Bottom tab bar (5 icons) + hamburger menu for remaining |

## Color Palette (Proposal)

| Role | Color |
|------|-------|
| Background | Dark (#0f0f0f or #1a1a1a) |
| Surface | Slightly lighter (#1f1f1f) |
| Primary | Stage amber/gold (#f59e0b or similar) |
| Text | White/off-white |
| Accent | Deep red or purple for highlights |

*Dark theme as default — fits stage/music aesthetic.*
