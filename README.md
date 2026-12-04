# Dear Valentine

Create a flower-themed note, share it by link, and download it as a PNG or JPG.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Start the app: `npm run dev`

The app stores notes in a Supabase `flower_notes` table with `flower_type`,
`note_design`, `recipient_name`, `message`, and `sender_name` fields.

##Netlify
https://valentines-p7dr.netlify.app/
