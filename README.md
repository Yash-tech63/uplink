# Uplink Enterprises website

Next.js 15 (App Router) + React 19 + Tailwind CSS 3 + GSAP 3. Contact form sends email through Resend.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

## Routes
- `/` sphere landing page, about, services, approach, values
- `/it-services` IT Services division
- `/software-automation` Software & Automation division
- `/api/contact` contact form endpoint (Resend)

## Contact form (Resend)
1. Create an account at resend.com and make an API key.
2. Set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` (see `.env.example`).
3. Testing: with the default sender `onboarding@resend.dev`, Resend only delivers to the email you signed up to Resend with. Sign up with enterpriseuplink@gmail.com, or verify your own domain in Resend and use an address on it.

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. vercel.com/new → import the repo (framework: Next.js, no settings to change).
3. Project → Settings → Environment Variables: add the four values from `.env.example`.
4. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your final domain so the sitemap and canonical URLs are right.

## Where things live
- `lib/data.js` all service lists, process steps and values (edit text here)
- `app/globals.css` the design (colours, spheres, cards, responsive rules)
- `tailwind.config.js` brand colours and fonts
- `components/Fx.jsx` scroll and pointer animations; `components/Gateway.jsx` sphere landing
