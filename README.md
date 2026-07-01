# Raato Mogajane Memorial Site — Supabase + Cloudflare Pages version

This is the same memorial site, rebuilt without the Express/Postgres backend.
It's now a plain static React app that talks to Supabase directly. No server
to run or pay for, no separate database to manage.

## What changed from the Replit version

- **No more Express server.** The app is now a static build (`npm run build`
  produces a `dist/` folder you can host anywhere).
- **Database moved from Replit's Postgres to Supabase** (the Rapha Lumina
  project), table `memorial_tributes`.
- **Photo uploads go to Supabase Storage** (bucket `tribute-photos`) instead
  of being saved as base64 blobs inside the database.
- Everything else — the tabs, the styling, the wording — is untouched.

## Running it locally

```
npm install
npm run dev
```

A `.env` file is already included with the Supabase URL and public (anon)
key wired up, so it should just work. If you ever need to recreate it, see
`.env.example`.

## Bringing across the old tributes

Use `migrate-tributes.mjs` (in your Replit project). Full instructions are
in the comments at the top of that file — in short: add two secrets in
Replit, run one command, and it copies every tribute (and photo) across to
Supabase.

## Putting it on GitHub

From this folder:

```
git init
git add .
git commit -m "Migrate memorial site to Supabase + static build"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

`.env` is already in `.gitignore`, so your keys won't end up in the repo (not
that it'd be a disaster if they did — it's just the public anon key — but
best habit either way).

## Deploying on Cloudflare Pages

1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect
   to Git**, and pick this repository.
2. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Environment variables**, add these two (same values as your
   `.env` file):
   - `VITE_SUPABASE_URL` = `https://vousucfboetqtppjywlg.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = (copy from `.env`)
4. Deploy. Every push to `main` will rebuild and redeploy automatically
   after this.
5. Once it's live, add your custom domain under the project's **Custom
   domains** tab if you want one pointing at it.

That's the whole thing — no Workers, no wrangler config needed, since Pages
builds straight from the GitHub repo.
