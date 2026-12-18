# Support Ticket System - Web

Next.js frontend for the support ticket platform. Customers raise tickets and
follow their progress; support agents work the queue; admins assign and
oversee.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Runtime | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Lint and format | Biome |
| Package manager | bun |

## Getting started

```bash
bun install
bun dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
bun dev          # start the development server
bun run build    # production build
bun start        # serve the production build
bun lint         # Biome checks
bun format       # Biome writes formatting fixes
```

## Backend API

The API lives in the sibling `SupportTicketSystemBackend` repository and runs
on `http://localhost:5193` in development.

Authentication uses JWT bearer tokens: obtain one from `POST /api/auth/login`
and send it on every request as `Authorization: Bearer <token>`. The acting
user is always resolved server-side from the token, so requests never carry a
user id.

All ticket routes are under `api/tickets`. State transitions use `PATCH`
(`/api/tickets/{id}/status`, `/api/tickets/{id}/priority`), commands use `POST`
(`/api/tickets/{id}/accept`, `/reject`, `/cancel`, `/replies`).

List endpoints return a paged envelope:

```json
{
  "items": [],
  "totalCount": 0,
  "page": 1,
  "pageSize": 20,
  "totalPages": 0
}
```

Enums arrive as strings: `"Open"`, `"InProgress"`, `"Resolved"`, `"Closed"`
for status, and `"Low"`, `"Medium"`, `"High"` for priority.

Set the API base URL in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5193
```

## Layout

```
src/
└── app/
    ├── layout.tsx        # root layout, metadata, fonts
    ├── page.tsx          # landing page
    ├── globals.css       # Tailwind entry point
    └── ...               # routes
```

Routes follow the App Router conventions: `app/tickets/page.tsx` for the
ticket list, `app/tickets/[id]/page.tsx` for a single ticket, and
`app/tickets/new/page.tsx` for creating one.

## Conventions

See `AGENTS.md` for the full list.
