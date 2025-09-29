# ProTier MVP Wireframe (Next.js + Tailwind)

A zero-dependency UI wireframe you can deploy to Vercel in minutes.
No shadcn/ui, no env vars. Built for a one-week MVP-of-MVP validation.

## Run locally
```bash
npm i
npm run dev
```

## Deploy to Vercel
- Push to GitHub.
- Import in Vercel → framework: Next.js, build: `next build`, output: `.next`
- Ensure Node >= 18 (package.json engines already set).

## Structure
- `app/page.tsx` – Onboarding, Daily Plan, Logging, Progress sections.
- `app/layout.tsx` – Root layout.
- `app/globals.css` – Tailwind styles.
- Tailwind configured via `tailwind.config.js` and `postcss.config.js`.

## Notes
- This is a rule-based mock; there is no backend or AI yet.
- Add real logic later behind the same UI to validate interest first.
