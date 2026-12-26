# SecuralID

An educational website about digital security and personal data protection. It contains articles and a panel for managing articles and users.

Website: https://secural-id.vercel.app/

## Features

- Home page with a rotatable 3D phone that explains scam signs, and a "real or scam" exercise
- Message checker, first-aid steps for scam victims, articles by topic, and an about page
- Articles with sources, written in a small Markdown subset (`## ` heading, `- ` and `1. ` lists, `[text](https://...)`, `==danger==`)
- Editorial dashboard: review desk, article board, per-paragraph notes, live phone preview, writers, and admins
- SEO: server-rendered articles, canonical URLs, sitemap, robots, structured data, and share images
- Registration, login, and password reset

## Tech Stack

- Next.js 15 and React 19
- Supabase
- Tailwind CSS 3
- Lottie and Lucide icons

## Project Structure

| Path | Contents |
|---|---|
| `src/app` | Application pages. Everything under `src/app/dasbor` requires a login |
| `src/components` | Interface components |
| `src/lib/artikel.js` | Topics, statuses, and article helpers |
| `src/lib/artikelServer.js` | Published articles for the public pages, refreshed every 5 minutes |
| `supabase/migrations` | Database schema and access rules |
| `supabase/artikel-awal.json` | First articles that were added to the database |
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
# Optional
NEXT_PUBLIC_SITE_URL=
GOOGLE_SITE_VERIFICATION=
```

```bash
npm run dev
```

The application is available at `http://localhost:3000`.

## Google Search Console

1. Set `NEXT_PUBLIC_SITE_URL` in Vercel to the public address, for example `https://secural-id.vercel.app`.
2. In Search Console, add a **URL prefix** property with that address and choose the **HTML tag** method.
3. Copy only the value inside `content="..."` into `GOOGLE_SITE_VERIFICATION` in Vercel, then redeploy and press **Verify**.
4. Open **Sitemaps** and submit `sitemap.xml`.

## License

Copyright (c) 2025 RAFFZ Project. All rights reserved. See [LICENSE](LICENSE). Contact: [Rifki Aditya Hariyanto](https://github.com/rifkihariyanto25).
