# Amoah Peter Atuah Portfolio

A single-page creative portfolio built with Next.js, React Three Fiber, GSAP, Lenis and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project images

Project and profile images are stored in `public/image/`.

- Replace a file with the same filename to update an existing image.
- For a new filename, update the matching `src` path in `components/About.jsx` or `components/Projects.jsx`.
- Recommended formats: optimized WebP or JPEG; keep project images near 1600px wide.
- Keep descriptive `alt` text on every image.

## Contact email setup

Create a `.env.local` file:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- Set `CONTACT_FROM_EMAIL` to a verified Resend sender and `CONTACT_TO_EMAIL` to the inbox that should receive contact messages.

The form posts to `app/api/contact/route.js`.

## Deploy to Netlify

Connect the GitHub repository to Netlify. The root `netlify.toml` configures the `portfolio` base directory, `npm run build`, and Node.js 20. In the Netlify site dashboard, add these environment variables:

- `RESEND_API_KEY` — your Resend API key.
- `CONTACT_TO_EMAIL` — the inbox that receives contact form messages.
- `CONTACT_FROM_EMAIL` — a verified sender address in Resend.
- `NEXT_PUBLIC_SITE_URL` — the public URL of the deployed site, such as `https://your-site.netlify.app`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` and `NEXT_PUBLIC_SITE_URL` in Project Settings.
4. Set the project root to `portfolio` and deploy.

## Accessibility and performance

- Semantic sections, visible keyboard focus, labeled fields and live form status are included.
- The 3D scene clamps DPR, uses mobile particle limits, pauses while the tab is hidden and disables bloom on mobile.
- WebGL absence and reduced-motion preferences use the static fallback.
- The intro is skippable, session-based and locks scrolling while active.
