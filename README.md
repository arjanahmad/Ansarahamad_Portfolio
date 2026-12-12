# Ansar Ahamad — Executive Portfolio

A responsive, accessible, production-ready executive portfolio website for **Ansar Ahamad**, Deputy Regional Manager at **AU Small Finance Bank** (Microfinance Operations) and MBA graduate in Food & Agri Business Management.

## Overview

Designed with a restrained, editorial aesthetic suited to banking, microfinance leadership, and agri-business operations, the site presents verified career milestones, core operational competencies, academic credentials, certifications, downloadable CV access, and direct contact channels in both light (default) and dark themes.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/styles/index.css`)
- **Typography:** Self-hosted `@fontsource/manrope` (headings/UI) and `@fontsource/inter` (body copy)
- **Icons:** `lucide-react`
- **Deployment Target:** Static hosting on Netlify (`netlify.toml`)

## Project Structure

```text
├── index.html
├── netlify.toml
├── package.json
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/
│   │   ├── ansar-portrait-primary.{avif,webp,jpg}
│   │   └── ansar-portrait-executive.{avif,webp,jpg}
│   └── resume/
│       └── Ansar-Ahamad-Resume.pdf
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── BackToTop.tsx
    │   ├── Footer.tsx
    │   ├── Navbar.tsx
    │   ├── NotFound.tsx
    │   ├── SectionHeader.tsx
    │   └── ThemeToggle.tsx
    ├── data/
    │   └── portfolio.ts
    ├── hooks/
    │   ├── useActiveSection.ts
    │   ├── useReveal.ts
    │   └── useTheme.ts
    ├── sections/
    │   ├── AboutSection.tsx
    │   ├── CertificationsSection.tsx
    │   ├── ContactSection.tsx
    │   ├── EducationSection.tsx
    │   ├── ExperienceSection.tsx
    │   ├── ExpertiseSection.tsx
    │   ├── HeroSection.tsx
    │   └── HighlightsSection.tsx
    └── styles/
        └── index.css
```

## Local Setup & Commands

### Prerequisites

- Node.js `>= 20` and npm `>= 10`

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Type Check & Production Build

```bash
npm run typecheck
npm run build
```

### Local Production Preview

```bash
npm run preview
```

## Updating Portfolio Content

All structured profile data lives in [`src/data/portfolio.ts`](src/data/portfolio.ts), separated from UI components:

- **Profile & Contact Details:** Edit `profileData` (designation, summary copy, phone, email, LinkedIn URL, availability).
- **Experience Timeline:** Add or update entries in `experienceList`.
- **Areas of Expertise:** Update `expertiseList` (supports `Operations`, `Leadership`, `Governance`, and `Agri-Business` filters).
- **Verified Highlights:** Update `highlightsData.metrics` and `highlightsData.disclaimer`.
- **Education & Certifications:** Update `educationList` and `certificationList`. Optional `credentialUrl` fields can be added to certification items when verification links are available.
- **Theme Colors:** Adjust light (`:root`) and dark (`.dark`) CSS custom properties in [`src/styles/index.css`](src/styles/index.css).

### Replacing the Resume PDF

Replace `public/resume/Ansar-Ahamad-Resume.pdf` with the updated PDF keeping the same filename (or update `profileData.resume` in `src/data/portfolio.ts`).

### Replacing Profile Photographs

Replace the images inside `public/images/` (`ansar-portrait-primary.*` and `ansar-portrait-executive.*`) and update `profileData.images` in `src/data/portfolio.ts` if dimensions or filenames change.

## Contact Form & Optional Backend Configuration

The current static deployment uses a validated client-side inquiry composer in [`src/sections/ContactSection.tsx`](src/sections/ContactSection.tsx) that opens a pre-addressed `mailto:` draft in the visitor's email client and provides a one-click copy-draft fallback.

If you later connect a backend or form service:

- **Netlify Forms:** Add `data-netlify="true"` and a hidden `form-name` input to the `<form>` element, then submit via `fetch('/', { method: 'POST', ... })`.
- **Formspree / Custom API:** Post the validated `{ name, email, subject, message }` payload to your endpoint inside `handleSubmit`, keeping API keys out of client-side code.

## Deploying to GitHub & Netlify

### GitHub Upload

```bash
git init
git add .
git commit -m "Initial commit: Ansar Ahamad executive portfolio"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Netlify Deployment

1. Connect the GitHub repository in the Netlify dashboard (or deploy the `dist/` folder after `npm run build`).
2. Netlify will automatically read `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **SPA fallback:** `/* -> /index.html` (`200`)
3. Once your production domain is confirmed, add `<link rel="canonical" href="https://your-domain/" />`, `og:url`, and a `public/sitemap.xml` referencing the confirmed domain.

## Information Requiring Verification

The following items from the supplied CV were kept conservative or flagged rather than assumed:

1. **Syngenta India Limited Internship Dates:** The source CV states `1 May 2024 to 31 June 2024`. Because June has 30 days—and May 2024 overlaps with the Godrej Agrovet Limited internship (`1 April 2024 – 31 May 2024`)—the site displays `May – June 2024 (Provisional)` with an explicit verification note.
2. **High School Completion Year:** No passing year was provided for Girija B Singh Inter College, Achalpur, Amethi in the CV; the site displays `Year not provided in CV`.
3. **Current Posting Location:** The CV states field operations `"across assigned locations"` without naming a posting city for AU Small Finance Bank, so no city was assumed.
4. **Certificate Credential IDs / Links:** No certificate IDs or verification URLs were supplied for the two Udemy courses (`Excel: Beginner to Advanced` and `Digital Marketing Course`).
5. **Production Domain:** No live domain was invented; canonical URL, `og:url`, and `sitemap.xml` should be populated once the Netlify/custom domain is finalized.
