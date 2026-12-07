# Yoverth Preciado — Software Engineer Portfolio

Personal bilingual (**English / Español**) developer portfolio showcasing full-stack web applications, mobile apps with React Native & Expo, relational database design, and enterprise networking projects.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white)

## Features

- **100% Bilingual (EN / ES)** — instant client-side language switching via `context/LanguageContext.tsx` across hero, navigation, project case studies, about, contact, privacy policy, and 404 page
- **Interactive Split-Portrait Hero** — cursor-driven dual-role showcase (`Full Stack & Web Developer` / `Mobile & Software Engineering`) with responsive mobile layout
- **Categorized Project Case Studies** — filterable web, systems, networking, and mobile work (`/work/all`, `/work/web-uiux`, `/work/mobile`) with detailed media galleries and lightbox preview
- **Contact Form with Resend** — client & server validation, honeypot spam protection, and transactional email delivery via `/api/contact`
- **SEO & Metadata Ready** — App Router `metadata`, dynamic `opengraph-image`, `twitter-image`, `robots.ts`, `sitemap.ts`, and `manifest.ts`
- **Resume Downloads** — browser PDF preview and direct PDF/DOCX downloads from the navbar

## Tech Stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 14 (App Router), React 18, TypeScript 5 |
| Styling & Motion | Tailwind CSS 3, Framer Motion, Lucide Icons, React Icons |
| Email | Resend (`RESEND_API_KEY`) |
| Analytics & Hosting | Vercel Web Analytics, Vercel |

## Project Structure

```text
app/                  # App Router pages, SEO routes, and /api/contact
components/           # UI components (Hero, Navbar, Footer, Work, Contact, Privacy)
context/              # Bilingual EN/ES LanguageProvider
lib/                  # Site config, projects catalog, social links, custom hooks
public/               # Static CV files and project media (/work/*)
images/               # Portrait photography assets
```

## Getting Started

```bash
git clone https://github.com/yoverth/mihojadevida.git
cd mihojadevida
npm install
cp .env.example .env.local   # Add your Resend API key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Server-only Resend API key used by `app/api/contact/route.ts` |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL used for SEO metadata, `sitemap.xml`, and `robots.txt` |

## Contact

- **Email:** yoverpreciado23@gmail.com
- **GitHub:** [github.com/yoverth](https://github.com/yoverth)
- **LinkedIn:** [linkedin.com/in/yoverth-preciado](https://www.linkedin.com/in/yoverth-preciado/) *(verify slug if updated)*
