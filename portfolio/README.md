# Dipak Sah — Portfolio Website

A personal portfolio website showcasing my projects, skills, and background as a Software Developer & Researcher. Built with Next.js 16, React 19, Tailwind CSS 4, and TypeScript.

## About the Project

This portfolio is a single-page application featuring smooth scroll-based navigation and animated sections. It highlights my work in machine learning, full-stack development, and computer vision through detailed project cards with image galleries.

### Sections

- **Hero** — Introduction with animated text and call-to-action
- **About** — Background, education, and personal summary
- **Projects** — Featured and non-featured projects with image carousels, tech stacks, and links to GitHub repos
- **Skills** — Technical skills grouped by category
- **Contact** — Contact form and social links
- **Footer** — Site footer with navigation

### Featured Projects

| Project | Description | Tech |
|---------|-------------|------|
| **FormFit** | Real-time posture coach using webcam + MediaPipe for body joint detection, form scoring, and rep counting | JavaScript, MediaPipe, HTML Canvas |
| **Restaurant Automation** | Full restaurant management system with menu, orders, kitchen queue, billing, and sales reports | Python, Flask, SQLAlchemy, SQLite |
| **Video Captioning** | Bilingual video captioning for Nepali cultural content using CNN-LSTM architecture | Python, PyTorch, CNN-LSTM, NLP |

### Tech Stack

- **Framework:** Next.js 16 (App Router + Turbopack)
- **UI:** React 19, Tailwind CSS 4
- **Language:** TypeScript
- **Animations:** Custom fade-in and magnetic hover components

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later (recommended: 20+)
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/dipakcodes/portfolio.git

# Navigate to the project directory
cd portfolio
```

### Development Server

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page assembling all sections
│   ├── globals.css         # Global styles and Tailwind imports
│   └── projects/
│       └── [slug]/
│           └── page.tsx    # Dynamic project detail pages
├── components/
│   ├── Nav.tsx             # Navigation bar
│   ├── Hero.tsx            # Hero/intro section
│   ├── About.tsx           # About section
│   ├── Projects.tsx        # Projects grid
│   ├── Skills.tsx          # Skills section
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   ├── FadeIn.tsx          # Scroll-triggered fade-in animation wrapper
│   ├── Magnetic.tsx        # Magnetic hover effect component
│   └── TiltCard.tsx        # 3D tilt card effect
├── lib/
│   └── projects.ts         # Project data (names, descriptions, images, tech)
├── public/
│   └── projects/           # Project screenshot images
│       ├── formfit/
│       ├── restaurant-automation/
│       └── video-captioning/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

## How to Add or Update Projects

1. Add project images to `public/projects/<project-slug>/`
2. Open `lib/projects.ts` and add a new entry to the `projects` array following the existing `Project` interface:

```typescript
{
  name: "Project Name",
  slug: "project-slug",
  description: "Short description",
  longDescription: "Detailed description",
  tech: ["Tech1", "Tech2"],
  date: "Month Year",
  github: "https://github.com/...",
  featured: true,
  images: ["/projects/slug/image-1.png"],
  role: "Your Role",
  highlights: ["Highlight 1", "Highlight 2"],
}
```

3. The project detail page is automatically generated via the dynamic route at `app/projects/[slug]/page.tsx`.

## License

This project is for personal use. All rights reserved.
