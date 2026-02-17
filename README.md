# Bookmark Manager

A full-stack bookmark manager built with Next.js and Supabase. Save, organize, and manage your bookmarks with Google authentication and realtime updates.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** TypeScript
- **Auth & Database:** [Supabase](https://supabase.com) (PostgreSQL + Google OAuth)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- **Package Manager:** pnpm

## Features

- **Google OAuth** — Sign in securely with your Google account via Supabase Auth
- **Add Bookmarks** — Save bookmarks with a title and URL
- **Delete Bookmarks** — Remove bookmarks with a confirmation dialog
- **Realtime Updates** — Bookmarks sync instantly across tabs via Supabase Realtime
- **Server-Side Auth** — Protected routes with server-side session checks

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v20+)
- [pnpm](https://pnpm.io)
- A [Supabase](https://supabase.com) project

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd bookmark
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in your Supabase project dashboard under **Settings → API**.

### 4. Set up the database

Create a `bookmarks` table in your Supabase project with the following schema:

| Column       | Type        | Details                          |
| ------------ | ----------- | -------------------------------- |
| `id`         | `uuid`      | Primary key, default `gen_random_uuid()` |
| `title`      | `text`      | Bookmark title                   |
| `url`        | `text`      | Bookmark URL                     |
| `user_id`    | `uuid`      | References `auth.users(id)`      |
| `created_at` | `timestamptz` | Default `now()`                |

Enable **Realtime** on the `bookmarks` table for live updates.

### 5. Configure Google OAuth

1. In your Supabase dashboard, go to **Authentication → Providers → Google**
2. Enable the Google provider and add your Google OAuth credentials
3. Set the redirect URL to `http://localhost:3000/auth/callback`

### 6. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── auth/callback/     # OAuth callback handler
│   ├── dashboard/         # Protected dashboard page
│   ├── layout.tsx         # Root layout with auth listener
│   ├── page.tsx           # Landing page with login
│   └── globals.css        # Global styles & theme
├── components/
│   ├── auth/              # Login, Logout, Auth refresh
│   ├── bookmark/          # Bookmark list, form, delete confirmation
│   └── ui/                # Reusable UI components (shadcn/ui)
└── lib/
    └── supabase/          # Supabase client & server utilities
```

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `pnpm dev`     | Start development server |
| `pnpm build`   | Build for production     |
| `pnpm start`   | Start production server  |
| `pnpm lint`    | Run ESLint               |

## Deployment

Deploy to [Vercel](https://vercel.com) for the best Next.js experience:

1. Push your code to a Git repository
2. Import the project on [Vercel](https://vercel.com/new)
3. Add your environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
4. Update the Google OAuth redirect URL in Supabase to your production domain

