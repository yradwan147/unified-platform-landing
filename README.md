# Unified Platform - Landing Page

A high-converting Next.js landing page for Unified Platform, the AI-powered gamified education platform.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS with custom gradient theme
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans, Inter (via Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## Deployment

### Railway (Recommended)

This project is Railway-ready. Simply:

1. Connect your GitHub repository to Railway
2. Railway will auto-detect Next.js and deploy

No additional configuration needed - Railway handles everything automatically.

### Vercel

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["npm", "start"]
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with fonts & metadata
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles & Tailwind config
├── components/
│   ├── Navbar.tsx      # Sticky navigation with CTA
│   ├── Hero.tsx        # Hero section with animations
│   ├── SocialProof.tsx # Partner logos bar
│   ├── Problem.tsx     # Pain points & statistics
│   ├── Features.tsx    # 4 main selling points
│   ├── HowItWorks.tsx  # 3-step process
│   ├── Benefits.tsx    # Outcome metrics
│   ├── Testimonials.tsx# Customer quotes
│   ├── CTA.tsx         # Final call-to-action
│   └── Footer.tsx      # Footer with links
├── public/             # Static assets
└── tailwind.config.ts  # Tailwind configuration
```

## Features

1. **AI-Powered Lesson Planner** - Story-driven lesson generation
2. **Gamification Templates** - PvP, collaborative, time-pressure modes
3. **Behavioral Analytics** - Beyond correctness metrics
4. **Socratic AI Tutor** - Critical thinking through questioning

## Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: "#6366f1",   // Indigo
  secondary: "#8b5cf6", // Purple
  accent: "#06b6d4",    // Cyan
  dark: "#0f172a",      // Background
}
```

### Content

Update the content in each component file under `components/`.

## License

Proprietary - Unified Platform
