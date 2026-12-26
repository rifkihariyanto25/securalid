# SecuralID

An educational website about digital security and personal data protection. It contains articles and a panel for managing articles and users.

Website: https://secural-id.vercel.app/

## Features

- Home page with optional audio narration
- Article list and details
- Article management with statuses and admin comments
- User management
- Registration, login, and password reset

## Tech Stack

- Next.js 15 and React 19
- Supabase
- Tailwind CSS 3
- Lottie and Lucide icons

## Project Structure

| Path | Contents |
|---|---|
| `src/app` | Application pages |
| `src/components` | Interface components |
| `src/lib/supabase.js` | Supabase connection |
| `supabase/migrations` | Database schema and access rules |
| `src/app/api/jaga` | Daily database ping (Vercel Cron) that keeps the free Supabase project active |

## Getting Started

Prerequisites: Node.js 18 or later and a Supabase project.

```bash
git clone https://github.com/rifkihariyanto25/securalid.git
cd securalid
npm install
```

Create a `.env.local` file with the following contents.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

```bash
npm run dev
```

The application is available at `http://localhost:3000`.

## License

Copyright (c) 2025 RAFFZ Project. All rights reserved. See [LICENSE](LICENSE). Contact: [Rifki Aditya Hariyanto](https://github.com/rifkihariyanto25).
