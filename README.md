# Build My Site

Single-page marketing website for **Build My Site** — a two-developer agency building affordable websites for small businesses.

## Tech Stack

- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion (with `prefers-reduced-motion` support)
- **Icons**: `lucide-react`
- **Fonts**: `next/font/google` (`Space Grotesk` & `Inter`)
- **Architecture**: Fully static, frontend-only (no database, no backend, no API routes)

## Environment Variables

Copy `.env.example` to `.env.local` and configure if needed:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number in international format without `+` (defaults to `917880731177`).
- `NEXT_PUBLIC_SITE_URL` — Public canonical URL used for SEO metadata, `sitemap.xml`, and `robots.txt`.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Lint

```bash
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=917880731177`
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app`
4. Click **Deploy**. Vercel automatically detects Next.js and serves the static pages and optimized images.

## Deploying to Netlify

`netlify.toml` is already configured with `npm run build`, `.next`, Node 22, and `@netlify/plugin-nextjs`.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Netlify Dashboard](https://app.netlify.com/start) (Netlify reads `netlify.toml` automatically).
3. Add environment variables in **Site configuration → Environment variables**:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=917880731177`
   - `NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app`
4. Click **Deploy site** (or run `npx netlify-cli deploy --prod`).

## Sample Work Placeholders

Replace the placeholder screenshots in `public/samples/` (`little-knot-placeholder.png` and `sweetsis-placeholder.png`) with live captures of each project (look for `TODO` comments in `app/page.tsx` and `components/SampleCard.tsx`).
