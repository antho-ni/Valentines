# Send Flowers 💐

A single-page Valentine's gift app. Pick a bouquet, write a note, and share a link that reveals a blooming ASCII flower canvas with a personal card.

## Features

- Five flower bundles: roses, tulips, sunflowers, lilies, mixed
- Canvas-drawn ASCII bouquet that blooms on open (respects `prefers-reduced-motion`)
- Recipient/sender names and a personal message (max 40/40/500 chars)
- Shareable link generated per gift
- Copy-to-clipboard button
- Backend via Supabase (anonymous key, client-side only)

## Project structure

```
index.html   # Single-file app: HTML, CSS, vanilla JS, Supabase client
config.js    # Local credentials (gitignored — do not commit)
config.example.js  # Credentials template
package.json # Supabase JS dependencies (installed via CDN in index.html)
```

## Security

- Supabase credentials live in `config.js`, which is gitignored and excluded from commits.
- Never commit real keys to a public repo; use `config.example.js` as the template.
- The anon key is client-side by design. Enable Row Level Security (RLS) on Supabase and restrict policies so anonymous users can only `INSERT` into `gifts` via `create_gift` and `SELECT` via `get_gift`.

## Deploy to Netlify

1. Push this repo to GitHub (do **not** commit `config.js` or `node_modules`).
2. Connect the repo in Netlify.
3. In Netlify, go to **Site settings → Environment variables** and add:
   - `SUPABASE_URL` — your Supabase project URL
   - `SUPABASE_KEY` — your Supabase anon/public key
4. Netlify runs `npm run build` and publishes the compiled Vite app from `dist/`. The build reads these variables without writing credentials into tracked files. The Supabase URL and publishable/anon key are included in the browser bundle by design; enable Row Level Security and keep service-role keys out of client environment variables.
5. Deploy.

`netlify.toml` configures the build, publish directory, SPA route fallback, and narrowly excludes the public Supabase URL/key from Netlify's secrets scan.

## Setup

1. Clone or copy the files into your web root (e.g. `C:\xampp\htdocs\Valentines`).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Open `index.html` in a browser (or serve via XAMPP: `http://localhost/Valentines`).

### Supabase configuration

1. Create a Supabase project and note the Project URL and anon/public key from **Project Settings > API**.
2. Copy `config.example.js` to `config.js` and fill in your credentials:

   ```js
   const SUPABASE_CONFIG = {
     url: "https://your-project-ref.supabase.co",
     key: "sb_publishable_your_anon_key",
   };
   ```

   `config.js` is gitignored and must NOT be committed to a public repo.

3. In the Supabase SQL Editor, create the two RPC functions the app calls:

   - `create_gift(p_bundle, p_recipient, p_sender, p_message)` — inserts a gift and returns its shareable id.
   - `get_gift(p_id)` — returns the gift row for a given id.

   Example schema:

   ```sql
   create table gifts (
     id uuid primary key default gen_random_uuid(),
     bundle text not null,
     recipient text not null,
     sender text not null,
     message text not null,
     created_at timestamptz default now()
   );

   create or replace function create_gift(
     p_bundle text, p_recipient text, p_sender text, p_message text
   ) returns uuid language plpgsql as $$
   declare new_id uuid;
   begin
     insert into gifts (bundle, recipient, sender, message)
     values (p_bundle, p_recipient, p_sender, p_message)
     returning id into new_id;
     return new_id;
   end;
   $$;

   create or replace function get_gift(p_id uuid) returns setof gifts language plpgsql as $$
   begin
     return query select * from gifts where id = p_id;
   end;
   $$;
   ```

   Enable RLS on `gifts` and add permissive select/insert policies if needed, or rely on the anon key for this demo.

## Usage

1. Open the app, choose a flower bundle, and fill in recipient, sender, and message.
2. Click **Create link** — a shareable link appears. Copy it.
3. Send the link to the recipient. They click **Open your gift** to reveal the blooming bouquet and your card.
4. From the gift page, **Send flowers back** returns to the maker view.

## Notes

- No build step, no framework — just open `index.html`.
- The Supabase key embedded in the file is a publishable/anon key intended for client-side use.
- Reduced motion is honored; the bloom animation stays still when `prefers-reduced-motion: reduce` is active.

## License

MIT