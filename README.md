<div align="center">

<img src="./public/favicon.svg" alt="SP Logo" width="64" height="64" />

# Sam Prakash S — Developer Portfolio

**Software Engineer at Telliant Systems · .NET · ASP.NET Core · React · SQL Server · Microsoft Azure**

[![Live Site](https://img.shields.io/badge/Live_Site-samprakash--s.vercel.app-ff4d1c?style=for-the-badge&logo=vercel&logoColor=white)](https://samprakash-s.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-samprakash02-111113?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/samprakash02/)
[![GitHub](https://img.shields.io/badge/GitHub-mr--sam2004-111113?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mr-sam2004)

[**View Live Portfolio →**](https://samprakash-s.vercel.app)

</div>

---

## Preview

### Home Hero & Voice Intro Portrait
![Home Hero](./docs/screenshots/home.png)

### Featured Projects (Grid & Sticky-Stacking Deck)
![Projects Showcase](./docs/screenshots/projects.png)

### About & Editorial Profile
![About Page](./docs/screenshots/about.png)

---

## Highlights

- **Obsidian Editorial Design** — Matte charcoal canvas (`#0b0b0c`), warm bone ink (`#ebe9e1`), subtle film grain, fine hairline borders, and a single signal vermilion accent (`#ff4d1c`).
- **Integrated Neural Voice Intro** — Click **Play** on the Home portrait to hear a natural Indian English voice intro (`en-IN-PrabhatNeural`) with millisecond-synced captions, live waveform equalizer bars, and a reactive rim glow.
- **Tactile Motion System** — Built with Framer Motion + Lenis smooth scroll, pointer-reactive 2D drafting field, custom contextual spring cursor, 3D perspective tilt stage, scroll-velocity marquee, interactive draggable 3D skill sphere, and scroll-linked sticky-stacking project deck.
- **Real Project Showcases** — Live screenshots captured from **CogniCare+**, **TherapyKids+**, and **SmartCare+**, an authentic **StudentManagementSystem.java** CLI terminal preview, and a **HealthCheckPro** dashboard preview, complete with a scrollable case-study modal and keyboard (`←` / `→`) navigation.
- **Recruiter-Ready Controls** — Persistent **Resume PDF** download button in the navbar, hero, experience page, about page, and footer, plus a direct one-click **Web3Forms** contact form.
- **Performance & Routing** — Route-level code splitting (`React.lazy` + `Suspense`), zero build warnings, Open Graph & Twitter meta tags, custom `SP.` SVG favicon, and SPA rewrites via `vercel.json` and `public/_redirects`.

---

## Featured Projects

| # | Project | Stack | Repository |
|---|---------|-------|------------|
| 01 | **CogniCare+** — Computerized Cognitive Retraining Program | React 18, Vite, Tailwind, Spring Boot 3.2, SQL Server, JWT | [mr-sam2004/CogniCare-](https://github.com/mr-sam2004/CogniCare-) |
| 02 | **TherapyKids+** — Pediatric Therapy Platform with AI Focus Tracking | React, Tailwind, Spring Boot, Python FastAPI, JPA, JWT | [mr-sam2004/Final_Year_project](https://github.com/mr-sam2004/Final_Year_project) |
| 03 | **SmartCare+** — Digital Healthcare Management System | React 18, Axios, Java 17, Spring Boot, SQL Server, JWT | [mr-sam2004/SmartCare-](https://github.com/mr-sam2004/SmartCare-) |
| 04 | **HealthCheckPro** — Holistic Health Assessment & Leaderboard | JavaScript, HTML5, CSS3, UI/UX Design | — |
| 05 | **Student Management System** — Modular OOP Java CLI | Java, OOP, CLI | [mr-sam2004/Java-Management-System](https://github.com/mr-sam2004/Java-Management-System) |

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 6, React Router 7
- **Styling:** Tailwind CSS v4 (`Inter Tight`, `Instrument Serif`, `JetBrains Mono`)
- **Motion & UX:** Framer Motion 12, Lenis Smooth Scroll, Lucide Icons, HTML5 Canvas 2D
- **Contact Delivery:** Web3Forms API (optional Formspree support & `mailto:` fallback)
- **Hosting:** Vercel (`vercel.json` SPA rewrites)

---

## Project Structure

```text
├── docs/screenshots/          # README preview captures
├── public/
│   ├── projects/              # Real live website screenshots
│   ├── favicon.svg            # Custom SP. brand mark
│   ├── intro.mp3 / intro.vtt  # Neural voice intro & subtitles
│   ├── photo.jpg              # Seamless Obsidian portrait
│   ├── Sam_Prakash_Resume.pdf # Downloadable resume
│   └── _redirects             # Netlify SPA rewrite fallback
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar & Footer
│   │   ├── motion/            # Cursor, Field, Tilt, Spotlight, Marquee, Sphere
│   │   ├── BrandLogo.tsx
│   │   ├── HeroVoicePortrait.tsx
│   │   ├── ProjectArtwork.tsx
│   │   ├── ProjectModal.tsx
│   │   └── StickyProjectDeck.tsx
│   ├── context/LenisContext.tsx
│   ├── data/profile.ts        # Single source of truth for all content
│   └── pages/                 # Home, Projects, Experience, About, Contact
├── .env.example
├── vercel.json
└── vite.config.ts
```

---

## Run Locally

```bash
git clone https://github.com/mr-sam2004/portfolio.git
cd portfolio
npm install
cp .env.example .env   # Add your free VITE_WEB3FORMS_KEY
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## Environment Variables

Create a `.env` file (or configure in **Vercel → Settings → Environment Variables**):

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
# Or use Formspree instead:
# VITE_FORMSPREE_URL=https://formspree.io/f/your_form_id
```

---

## Contact

- **Live Portfolio:** [samprakash-s.vercel.app](https://samprakash-s.vercel.app)
- **LinkedIn:** [linkedin.com/in/samprakash02](https://www.linkedin.com/in/samprakash02/)
- **GitHub:** [github.com/mr-sam2004](https://github.com/mr-sam2004)
- **Email:** samprakash.s2004@gmail.com
- **Location:** Chennai, India (IST)
