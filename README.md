# PINO Biomedical Solutions — Marketing Website

A modern, professional, single-page marketing website for **PINO Biomedical Solutions**, a biomedical equipment servicing company based in Kitala, Entebbe, Uganda.

## Company Overview

- **Lead Contact:** Kyanamira Chrispine — Lead Biomedical Technician
- **Location:** Kitala, Entebbe, Uganda
- **Phone:** +256 761 300281 | +256 767 729102
- **Email:** josephchrispine7@gmail.com
- **Services:** Biomedical equipment repair, maintenance, sales, installation, technical advisory, and AC/refrigeration maintenance for healthcare facilities across Uganda and East Africa.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Fonts:** Poppins (headings) + Inter (body) via `next/font/google`
- **Images:** AI-generated original photography (no stock photos)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata, Open Graph
│   ├── page.tsx            # Main page composing all sections
│   └── globals.css         # Brand colors, animations, global styles
├── components/
│   ├── pino-logo.tsx       # Reusable SVG logo (teal badge + P + tools)
│   ├── pino-navbar.tsx     # Sticky navbar with mobile menu
│   ├── pino-hero.tsx       # Hero section with gradient + CTAs
│   ├── pino-services.tsx   # 5 service cards + CTA card
│   ├── pino-about.tsx      # Two-column about + lead technician
│   ├── pino-gallery.tsx    # 3x2 image grid with captions
│   ├── pino-why-choose.tsx # Value props + stats strip
│   ├── pino-contact.tsx    # Contact form (Netlify Forms) + map
│   └── pino-footer.tsx     # Footer with links + contact info
├── hooks/
│   └── use-reveal.ts       # Scroll-triggered fade-in animation hook
public/
├── logo.svg                # PINO logo (used as favicon + share image)
└── images/                 # AI-generated images (about + gallery)
```

## Brand Colors

| Color              | Hex       | Usage                                    |
|--------------------|-----------|------------------------------------------|
| Primary Teal       | `#0F7A6E` | Logo, primary brand, section backgrounds |
| Dark Navy / Ink    | `#0F172A` | Headlines, dark sections                 |
| Muted Slate Blue   | `#6B87A8` | Secondary accents, subtitles             |
| Amber / Gold       | `#F59E0B` | CTA buttons, highlight accents           |
| White / Off-white  | `#FFFFFF` / `#F8FAFC` | Backgrounds                   |
| Body Text          | `#334155` | Paragraph text                           |

## Local Development

```bash
# Install dependencies
bun install

# Run dev server
bun run dev

# Build for production
bun run build

# Lint
bun run lint
```

The dev server runs on `http://localhost:3000`.

## Deployment to Netlify

This site is ready to deploy on Netlify. The contact form uses **Netlify Forms** — submissions are captured automatically with no backend required.

### Option 1: Drag-and-Drop Deploy

1. Run `bun run build` locally to generate the `.next` build.
2. Drag your project folder into the Netlify dashboard at [app.netlify.com/drop](https://app.netlify.com/drop).

### Option 2: Connect via Git (Recommended)

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Log in to [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Connect your repository.
4. Netlify will auto-detect Next.js. Use these settings:
   - **Build command:** `bun run build` (or `npm run build`)
   - **Publish directory:** `.next` (Netlify's Next.js plugin handles this automatically)
5. Click **Deploy**.

### Netlify Forms Setup

The contact form is already configured for Netlify Forms:

- A hidden static HTML form is included for Netlify's form detection bots.
- The visible form submits via `POST` with `application/x-www-form-urlencoded`.
- Form submissions will appear in your Netlify dashboard under **Forms**.
- You can configure email/Slack notifications from the Netlify Forms panel.

No additional backend or API routes are required.

## Features

- ✅ Fully responsive (mobile-first, tested for phone/tablet/desktop)
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Smooth scroll navigation
- ✅ Scroll-triggered fade-in animations on all sections
- ✅ Hover lift effects on service cards and gallery images
- ✅ SEO-optimized (meta title, description, Open Graph, Twitter cards)
- ✅ Accessible (semantic HTML5, ARIA labels, alt text, keyboard navigation)
- ✅ AI-generated original images (no stock photos, no copyrighted material)
- ✅ Netlify Forms ready (client-side only, no backend needed)
- ✅ Embedded map for Entebbe location
- ✅ Click-to-call and mailto links

## License

© PINO Biomedical Solutions. All rights reserved.
