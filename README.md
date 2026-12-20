# Vaibhav Joshi – Data Analyst Portfolio
Next.js 14 · TypeScript · Tailwind · Framer Motion · Lucide

## Run locally
npm install && cp .env.example .env.local && npm run dev

## Before deploying
1. Add the resume PDF at `public/Vaibhav_Joshi_Resume.pdf` (Download Resume button points here).
2. Get a free key at web3forms.com (use vaibhavbhaskarjoshi@gmail.com) and set `WEB3FORMS_ACCESS_KEY`.
3. In `lib/data.ts`, add a `repo` URL per project once the real repositories exist, and link it in `app/page.tsx` (currently each card links to the GitHub profile).

## Deploy to Vercel
Push to GitHub → vercel.com/new → import → add `WEB3FORMS_ACCESS_KEY` under Environment Variables → Deploy.
