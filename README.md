# Abhiram Tiyu — Portfolio

A minimal, editorial-style portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Getting started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & run locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
```

## Deploy to Vercel (free)

### Option 1 — Push to GitHub first (recommended)
1. Create a new repo on GitHub (e.g. `abhiram-portfolio`)
2. Push this code:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/abhiram-portfolio.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) and sign in with GitHub
4. Click **"Add New Project"** → Import your repo
5. Click **Deploy** — done!

Every time you push to `main`, Vercel auto-deploys.

### Option 2 — Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts. Your site will be live at `your-project.vercel.app`.

### Custom domain (optional, later)
1. Buy a domain (e.g. `abhiramtiyu.dev` from Namecheap/Google Domains)
2. In Vercel dashboard → Settings → Domains → Add your domain
3. Update DNS as instructed — takes ~5 minutes

## Customizing your content

### Add your photo
Replace the placeholder in `src/components/Hero.tsx`:
```tsx
// Replace the placeholder div with:
<Image src="/your-photo.jpg" alt="Abhiram Tiyu" width={220} height={280} className="object-cover" />
```
Put your photo in the `public/` folder.

### Add gallery images
1. Put your butterfly photos and sketch images in `public/gallery/`
2. Update `src/data/content.ts` — replace the `bg` gradient classes with actual images
3. In `src/components/GallerySection.tsx`, swap the gradient backgrounds with `<Image>` components

### Update projects
Edit `src/data/content.ts` to update project descriptions, tags, and metrics.

### Update links
Edit `src/components/Footer.tsx` to add your real GitHub, LinkedIn, and email URLs.

## Tech stack
- **Next.js 15** — App Router, static export ready
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Scroll-triggered animations
- **Google Fonts** — Syne, Source Serif 4, IBM Plex Mono

## Project structure
```
src/
├── app/
│   ├── globals.css      # Base styles, CSS variables, grain texture
│   ├── layout.tsx       # Root layout with fonts & metadata
│   └── page.tsx         # Main page composing all sections
├── components/
│   ├── Navbar.tsx       # Top navigation
│   ├── Hero.tsx         # Hero section with stats
│   ├── ProjectCard.tsx  # Reusable project card
│   ├── WorkSection.tsx  # Client work + side project
│   ├── GallerySection.tsx  # Tabbed gallery (butterflies/portraits)
│   ├── AboutSection.tsx # Quote + experience timeline
│   ├── Footer.tsx       # Status, links, location
│   └── useScrollReveal.ts  # Intersection Observer hook
└── data/
    └── content.ts       # All portfolio content in one place
```
