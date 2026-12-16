# Ashwin C — Personal Portfolio

Personal developer portfolio for **Ashwin C** (`AI & Full Stack Developer | Computer Science Engineering Student`), built to present projects, system architecture diagrams, technical skills, education, certifications, live GitHub activity, and direct email contact.

**GitHub Repository:** https://github.com/ashwin2006-ai/Portfolio

## Main Features
- **Name-Focused Full-Screen Hero**: Centered hero displaying **Ashwin C**, animated role cycling, short introduction, **View Projects** and **Get in Touch** actions, and smooth **SCROLL** indicator.
- **Scroll-Triggered Floating Pill Navbar**: Hidden on the initial Hero screen and revealed smoothly upon scrolling past Hero, featuring active-section highlighting, Light/Dark theme toggle, mobile drawer, and **Resume** PDF link.
- **Default Light Theme + Optional Dark Mode**: Opens in clean Light Mode on every fresh session (`sessionStorage` scoped) with an instant Dark Mode toggle and zero pre-hydration flash.
- **Featured Projects & Case Studies (`/projects/:slug`)**: Dedicated project detail pages with overview, problem statement, solution, custom SVG system architecture diagrams, implementation details, and verified GitHub repository links.
- **Live GitHub Activity**: Connects to the official GitHub REST API for [`ashwin2006-ai`](https://github.com/ashwin2006-ai) with session caching and graceful rate-limit/offline handling.
- **End-to-End Contact System (`POST /api/contact`)**:
  - Server-side input validation, CR/LF header-injection sanitization, HTML escaping, honeypot anti-spam field, and per-IP rate limiting.
  - Real email delivery via **Resend** to `ashwincaliaperoumal@gmail.com`.
  - **Open in Email Client** validates inputs and opens a pre-filled **Gmail Compose** tab (with `mailto:` fallback).

## Technology Stack
- **Frontend**: React 19, Vite 8, React Router 7, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend / Serverless**: Vercel Node.js Serverless Function (`api/contact.js`), shared contact service (`server/contactService.js`), Resend SDK (`resend`)
- **Linting & Quality**: `oxlint`

## Installation & Local Development

```bash
git clone https://github.com/ashwin2006-ai/Portfolio.git
cd Portfolio
npm install
cp .env.example .env
```

Update `.env` with your server-side Resend credentials (never prefix secrets with `VITE_`):

```env
RESEND_API_KEY=your_resend_api_key
FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
CONTACT_EMAIL=ashwincaliaperoumal@gmail.com
```

Start the development server (Vite automatically serves `POST /api/contact` locally):

```bash
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (Vercel)
1. Push the repository to GitHub (`.gitignore` excludes `.env`, `node_modules/`, `dist/`, and `.vercel/`).
2. Import `ashwin2006-ai/Portfolio` into **Vercel** using the **Vite** framework preset.
3. In **Vercel → Project Settings → Environment Variables**, configure:
   - `RESEND_API_KEY`
   - `FROM_EMAIL`
   - `CONTACT_EMAIL` (`ashwincaliaperoumal@gmail.com`)
4. Deploy. `api/contact.js` handles `POST /api/contact`, and `vercel.json` preserves `/api/*` routing while rewriting SPA routes (`/projects/:slug`, 404) to `/index.html`.
